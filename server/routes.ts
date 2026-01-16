import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import multer from "multer";
import { v2 as cloudinary } from "cloudinary";
import axios from "axios";
import FormData from "form-data";
import sharp from "sharp";

// Configure Multer (Memory Storage)
const upload = multer({ storage: multer.memoryStorage() });

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Helper to upload buffer to Cloudinary
async function uploadToCloudinary(buffer: Buffer): Promise<string> {
  return new Promise((resolve, reject) => {
    // If credentials are missing, we can't upload.
    if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
      return reject(new Error("Cloudinary credentials are missing"));
    }

    const uploadStream = cloudinary.uploader.upload_stream(
      { resource_type: "image" },
      (error, result) => {
        if (error) return reject(error);
        if (!result?.secure_url) return reject(new Error("Upload failed"));
        resolve(result.secure_url);
      }
    );
    uploadStream.end(buffer);
  });
}

export async function registerRoutes(httpServer: Server, app: Express): Promise<Server> {
  // GET Images
  app.get(api.images.list.path, async (req, res) => {
    const images = await storage.getImages();
    res.json(images);
  });

  // POST Upload
  app.post(api.images.upload.path, upload.single("image"), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No image uploaded" });
      }

      const originalBuffer = req.file.buffer;

      // Check API Keys
      if (!process.env.REMOVE_BG_KEY) {
        return res.status(500).json({ message: "REMOVE_BG_KEY is missing" });
      }

      // 2. Remove Background (Step 2 before upload, or parallel)
      // Let's do parallel uploads/processing where possible, but we need the processed image.
      
      console.log("Starting Remove.bg processing...");
      const formData = new FormData();
      formData.append("image_file", originalBuffer, "image.png");
      formData.append("size", "auto");

      const removeBgResponse = await axios.post(
        "https://api.remove.bg/v1.0/removebg",
        formData,
        {
          headers: {
            ...formData.getHeaders(),
            "X-Api-Key": process.env.REMOVE_BG_KEY,
          },
          responseType: "arraybuffer",
        }
      );
      console.log("Remove.bg successful");

      const noBgBuffer = Buffer.from(removeBgResponse.data);

      // 3. Flip Horizontal with Sharp
      console.log("Flipping image...");
      const flippedBuffer = await sharp(noBgBuffer).flop().toBuffer();

      // 1 & 4. Upload BOTH to Cloudinary
      console.log("Uploading to Cloudinary...");
      const [originalUrl, processedUrl] = await Promise.all([
        uploadToCloudinary(originalBuffer),
        uploadToCloudinary(flippedBuffer),
      ]);

      // 5. Save to DB
      const image = await storage.createImage({
        originalUrl,
        processedUrl,
      });

      res.status(201).json(image);

    } catch (error: any) {
      console.error("Processing error:", error.response?.data ? String(Buffer.from(error.response.data).toString()) : error.message);
      res.status(500).json({ 
        message: "Failed to process image", 
        details: error.response?.data ? String(Buffer.from(error.response.data).toString()) : error.message 
      });
    }
  });

  // DELETE Image
  app.delete(api.images.delete.path, async (req, res) => {
    const id = Number(req.params.id);
    const image = await storage.getImage(id);
    if (!image) {
      return res.status(404).json({ message: "Image not found" });
    }

    // Helper to extract public ID
    const getPublicId = (url: string) => {
        try {
            const parts = url.split('/');
            const filename = parts[parts.length - 1];
            return filename.split('.')[0];
        } catch (e) { return null; }
    };

    try {
        if (process.env.CLOUDINARY_CLOUD_NAME) {
            const publicIdOrig = getPublicId(image.originalUrl);
            const publicIdProc = getPublicId(image.processedUrl);
            if (publicIdOrig) await cloudinary.uploader.destroy(publicIdOrig);
            if (publicIdProc) await cloudinary.uploader.destroy(publicIdProc);
        }
    } catch (e) {
        console.error("Failed to delete from Cloudinary", e);
    }

    await storage.deleteImage(id);
    res.status(204).send();
  });

  return httpServer;
}
