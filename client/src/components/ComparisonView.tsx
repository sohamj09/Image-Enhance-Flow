import { motion } from "framer-motion";
import { Download, ExternalLink } from "lucide-react";

interface ComparisonViewProps {
  originalUrl: string;
  processedUrl: string;
}

export function ComparisonView({ originalUrl, processedUrl }: ComparisonViewProps) {
  return (
    <div className="mt-12 space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold font-display">Result</h2>
        <a 
          href={processedUrl} 
          download 
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors"
        >
          <Download className="w-4 h-4" />
          Download Result
        </a>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="group relative rounded-3xl overflow-hidden bg-black/40 border border-white/10 aspect-square"
        >
          <div className="absolute top-4 left-4 px-3 py-1 bg-black/50 backdrop-blur-md rounded-full text-xs font-medium border border-white/10 z-10">
            Original
          </div>
          <img 
            src={originalUrl} 
            alt="Original" 
            className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-500"
          />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="group relative rounded-3xl overflow-hidden bg-[url('https://media.istockphoto.com/id/1146252985/vector/transparent-background-grid-seamless-pattern.jpg?s=612x612&w=0&k=20&c=oF6V2O-Z_kMvD4g2E4p9H9U2qO4x1qVjW7X8mZ8bQ2g=')] bg-repeat border border-primary/20 shadow-2xl shadow-primary/10 aspect-square"
        >
          {/* Use Unsplash image for checkerboard background pattern above ^ using a stock vector representation */}
          
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />
          
          <div className="absolute top-4 left-4 px-3 py-1 bg-primary/90 text-white backdrop-blur-md rounded-full text-xs font-medium shadow-lg z-10">
            Processed
          </div>
          
          <img 
            src={processedUrl} 
            alt="Processed" 
            className="w-full h-full object-contain p-4 relative z-0 group-hover:scale-105 transition-transform duration-500"
          />

          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-20">
            <a 
              href={processedUrl}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 bg-white text-black rounded-full font-bold transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 flex items-center gap-2"
            >
              Open Full <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
