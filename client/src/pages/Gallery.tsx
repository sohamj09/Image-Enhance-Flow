import { Sidebar } from "@/components/Sidebar";
import { useImages, useDeleteImage } from "@/hooks/use-images";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, ExternalLink, Loader2, ImageOff } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";

export default function Gallery() {
  const { data: images, isLoading } = useImages();
  const { mutate: deleteImage, isPending: isDeleting } = useDeleteImage();
  const { toast } = useToast();

  const handleDelete = (id: number) => {
    deleteImage(id, {
      onSuccess: () => {
        toast({
          title: "Deleted",
          description: "Image removed from your gallery.",
        });
      },
      onError: () => {
        toast({
          variant: "destructive",
          title: "Error",
          description: "Failed to delete image.",
        });
      },
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex">
      <Sidebar />
      
      <main className="flex-1 md:ml-64 p-6 lg:p-12">
        <div className="max-w-6xl mx-auto space-y-8">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-2"
          >
            <h1 className="text-4xl font-bold font-display">Gallery</h1>
            <p className="text-muted-foreground">Your collection of processed masterpieces.</p>
          </motion.div>

          {isLoading ? (
            <div className="flex items-center justify-center h-64">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : images?.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-96 text-muted-foreground border border-dashed border-white/10 rounded-3xl bg-white/5">
              <ImageOff className="w-12 h-12 mb-4 opacity-50" />
              <p className="text-lg">No images yet</p>
              <p className="text-sm">Upload some magic to see them here.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              <AnimatePresence>
                {images?.map((image) => (
                  <motion.div
                    key={image.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="group relative rounded-2xl overflow-hidden bg-card border border-white/10 shadow-lg hover:shadow-xl hover:border-primary/50 transition-all duration-300"
                  >
                    <div className="aspect-[4/5] bg-[url('https://media.istockphoto.com/id/1146252985/vector/transparent-background-grid-seamless-pattern.jpg?s=612x612&w=0&k=20&c=oF6V2O-Z_kMvD4g2E4p9H9U2qO4x1qVjW7X8mZ8bQ2g=')] relative">
                      <img 
                        src={image.processedUrl} 
                        alt="Processed"
                        className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                      />
                      
                      {/* Overlay */}
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-3 p-4">
                        <a 
                          href={image.processedUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="px-4 py-2 bg-white text-black rounded-full text-sm font-bold flex items-center gap-2 hover:bg-white/90 transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300"
                        >
                          View Full <ExternalLink className="w-3 h-3" />
                        </a>
                        
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <button className="px-4 py-2 bg-destructive/90 text-white rounded-full text-sm font-bold flex items-center gap-2 hover:bg-destructive transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300 delay-75">
                              Delete <Trash2 className="w-3 h-3" />
                            </button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                              <AlertDialogDescription>
                                This action cannot be undone. This will permanently delete the processed image.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction 
                                onClick={() => handleDelete(image.id)}
                                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                              >
                                Delete
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
