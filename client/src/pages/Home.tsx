import { useState } from "react";
import { Sidebar } from "@/components/Sidebar";
import { ImageDropzone } from "@/components/ImageDropzone";
import { ComparisonView } from "@/components/ComparisonView";
import { useUploadImage } from "@/hooks/use-images";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import { Wand2 } from "lucide-react";

export default function Home() {
  const [result, setResult] = useState<{ originalUrl: string; processedUrl: string } | null>(null);
  const { mutate: uploadImage, isPending } = useUploadImage();
  const { toast } = useToast();

  const handleDrop = (files: File[]) => {
    const file = files[0];
    if (!file) return;

    // Reset previous result
    setResult(null);

    uploadImage(file, {
      onSuccess: (data) => {
        setResult({
          originalUrl: data.originalUrl,
          processedUrl: data.processedUrl,
        });
        toast({
          title: "Magic Complete! ✨",
          description: "Your image has been processed successfully.",
        });
      },
      onError: (error) => {
        toast({
          variant: "destructive",
          title: "Process Failed",
          description: error.message,
        });
      },
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex">
      <Sidebar />
      
      <main className="flex-1 md:ml-64 p-6 lg:p-12">
        <div className="max-w-5xl mx-auto space-y-12">
          
          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-4xl md:text-5xl font-bold font-display tracking-tight mb-4">
                Remove Background & <span className="gradient-text">Flip</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
                Instantly remove backgrounds and flip your images horizontally. 
                Perfect for e-commerce, profiles, and creative projects.
              </p>
            </motion.div>

            <div className="flex gap-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground bg-white/5 px-3 py-1.5 rounded-full border border-white/5">
                <Wand2 className="w-4 h-4 text-primary" />
                AI Powered Removal
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground bg-white/5 px-3 py-1.5 rounded-full border border-white/5">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                Auto-Flip
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <ImageDropzone onDrop={handleDrop} isUploading={isPending} />
          </motion.div>

          {result && (
            <ComparisonView 
              originalUrl={result.originalUrl} 
              processedUrl={result.processedUrl} 
            />
          )}

        </div>
      </main>
    </div>
  );
}
