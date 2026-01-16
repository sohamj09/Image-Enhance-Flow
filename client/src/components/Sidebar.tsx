import { Link, useLocation } from "wouter";
import { LayoutGrid, UploadCloud, Layers } from "lucide-react";
import { cn } from "@/lib/utils";

export function Sidebar() {
  const [location] = useLocation();

  const links = [
    { href: "/", label: "Upload", icon: UploadCloud },
    { href: "/gallery", label: "Gallery", icon: LayoutGrid },
  ];

  return (
    <div className="w-64 h-screen border-r border-white/10 bg-black/40 backdrop-blur-xl fixed left-0 top-0 hidden md:flex flex-col z-50">
      <div className="p-8">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-2 bg-primary/20 rounded-lg">
            <Layers className="w-6 h-6 text-primary" />
          </div>
          <h1 className="text-xl font-bold tracking-tight">Magick<span className="text-primary">Flip</span></h1>
        </div>

        <nav className="space-y-2">
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = location === link.href;
            
            return (
              <Link key={link.href} href={link.href}>
                <div className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 cursor-pointer group",
                  isActive 
                    ? "bg-primary text-white shadow-lg shadow-primary/25" 
                    : "text-muted-foreground hover:bg-white/5 hover:text-white"
                )}>
                  <Icon className={cn("w-5 h-5", isActive ? "text-white" : "group-hover:text-primary transition-colors")} />
                  <span className="font-medium">{link.label}</span>
                </div>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="mt-auto p-8 border-t border-white/5">
        <div className="bg-gradient-to-br from-primary/10 to-purple-900/10 rounded-2xl p-4 border border-primary/10">
          <p className="text-xs text-primary/80 font-medium mb-1">Pro Tip</p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Upload high-res images for better edge detection.
          </p>
        </div>
      </div>
    </div>
  );
}
