import { AudioCard } from "./AudioCard";
import { Button } from "@/components/ui/button";
import { ChevronRight, ChevronLeft } from "lucide-react";
import { useRef, useEffect, useState } from "react";

interface AudioContent {
  id: string;
  title: string;
  author: string;
  duration: string;
  rating: number;
  is_premium?: boolean;
  description?: string;
  category?: string;
  image_url?: string;
}

interface TrendingSectionProps {
  content: AudioContent[];
}

export function TrendingSection({ content }: TrendingSectionProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showHint, setShowHint] = useState(true);

  useEffect(() => {
    if (!scrollRef.current || content.length < 2) return;
    const shown = localStorage.getItem('trending_swipe_hint_shown');
    if (shown) {
      setShowHint(false);
      return;
    }
    const t1 = window.setTimeout(() => {
      scrollRef.current?.scrollBy({ left: 260, behavior: 'smooth' });
    }, 600);
    const t2 = window.setTimeout(() => {
      scrollRef.current?.scrollBy({ left: -260, behavior: 'smooth' });
    }, 1600);
    const t3 = window.setTimeout(() => {
      setShowHint(false);
      localStorage.setItem('trending_swipe_hint_shown', '1');
    }, 2600);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [content.length]);

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -320, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 320, behavior: 'smooth' });
    }
  };

  if (!content.length) return null;

  return (
    <section className="space-y-4 animate-fade-in">
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            🔥 Trending Now
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Most popular content this week
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={scrollLeft}
            className="h-8 w-8 rounded-full bg-gradient-primary/10 hover:bg-gradient-primary/20 transition-all duration-300"
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={scrollRight}
            className="h-8 w-8 rounded-full bg-gradient-primary/10 hover:bg-gradient-primary/20 transition-all duration-300"
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Horizontal Scrolling Content */}
      <div className="relative">
        <div 
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto scrollbar-hide pb-4 scroll-smooth snap-x snap-mandatory"
          style={{
            msOverflowStyle: 'none',
            scrollbarWidth: 'none'
          }}
        >
          {content.map((item, index) => (
            <div 
              key={item.id} 
              className="flex-shrink-0 w-72 snap-start animate-scale-in hover-scale"
              style={{
                animationDelay: `${index * 0.1}s`
              }}
            >
              <div role="button" tabIndex={0} onClick={() => window.location.href = `/player/${item.id}`} className="bg-gradient-card border border-border rounded-xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 group cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/50">
                {/* Premium Badge */}
                {item.is_premium && (
                  <div className="absolute top-3 left-3 z-10">
                    <div className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground text-xs font-medium px-3 py-1 rounded-full shadow-lg animate-pulse-glow">
                      Premium
                    </div>
                  </div>
                )}

                {/* Cover Image */}
                <div className="aspect-video bg-gradient-primary/20 relative overflow-hidden">
                  {item.image_url ? (
                    <img 
                      src={item.image_url} 
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full">
                      <div className="w-16 h-16 bg-gradient-primary/30 rounded-full flex items-center justify-center animate-pulse">
                        <div className="w-8 h-8 bg-primary rounded-full opacity-60"></div>
                      </div>
                    </div>
                  )}
                  
                  {/* Trending Badge */}
                  <div className="absolute top-3 right-3">
                    <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg">
                      🔥 TRENDING
                    </div>
                  </div>

                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                    <Button 
                      variant="player" 
                      size="player" 
                      className="animate-scale-in transform group-hover:scale-110 transition-transform duration-300"
                    >
                      <div className="w-6 h-6 text-white">▶</div>
                    </Button>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Swipe hint overlay */}
        {showHint && (
          <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 bg-background/80 text-foreground text-xs px-3 py-1 rounded-full shadow-card backdrop-blur-sm animate-fade-in">
            Swipe left to explore ←
          </div>
        )}

        {/* Gradient Overlays for Visual Effect */}
        <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-background to-transparent pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-background to-transparent pointer-events-none"></div>
      </div>
    </section>
  );
}