import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { UploadCloud, Image as ImageIcon, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ImageDropzoneProps {
  onDrop: (files: File[]) => void;
  isUploading: boolean;
}

export function ImageDropzone({ onDrop, isUploading }: ImageDropzoneProps) {
  const onDropCallback = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles?.length > 0) {
      onDrop(acceptedFiles);
    }
  }, [onDrop]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: onDropCallback,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.webp']
    },
    maxFiles: 1,
    disabled: isUploading
  });

  return (
    <div
      {...getRootProps()}
      className={`
        relative overflow-hidden rounded-3xl border-2 border-dashed transition-all duration-300 cursor-pointer
        flex flex-col items-center justify-center p-12 text-center h-[400px]
        bg-black/20 hover:bg-black/40 backdrop-blur-sm
        ${isDragActive ? "border-primary bg-primary/5 scale-[1.01]" : "border-white/10 hover:border-white/20"}
        ${isUploading ? "opacity-50 cursor-not-allowed border-none" : ""}
      `}
    >
      <input {...getInputProps()} />
      
      <AnimatePresence mode="wait">
        {isUploading ? (
          <motion.div
            key="uploading"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="flex flex-col items-center gap-6"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full" />
              <Loader2 className="w-16 h-16 text-primary animate-spin relative z-10" />
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-2">Processing Magic...</h3>
              <p className="text-muted-foreground">Removing background & flipping image</p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="idle"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="flex flex-col items-center gap-6"
          >
            <div className="p-6 rounded-2xl bg-gradient-to-br from-gray-800 to-gray-900 shadow-2xl border border-white/5 group-hover:scale-110 transition-transform duration-300">
              {isDragActive ? (
                <UploadCloud className="w-12 h-12 text-primary" />
              ) : (
                <ImageIcon className="w-12 h-12 text-white/50 group-hover:text-white transition-colors" />
              )}
            </div>
            
            <div className="space-y-2">
              <h3 className="text-2xl font-bold font-display">
                {isDragActive ? "Drop it like it's hot" : "Upload your image"}
              </h3>
              <p className="text-muted-foreground max-w-sm mx-auto">
                Drag & drop or click to select. Supports PNG, JPG, WEBP.
              </p>
            </div>

            <button className="px-6 py-2.5 rounded-full bg-white/5 border border-white/10 text-sm font-medium hover:bg-white/10 transition-colors">
              Browse Files
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
