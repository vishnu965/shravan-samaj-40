import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Download, Clock, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface AudioCardProps {
  id?: string;
  title: string;
  author: string;
  duration: string;
  category: string;
  rating: number;
  isPremium?: boolean;
  imageUrl?: string;
  description?: string;
}

export function AudioCard({
  id,
  title,
  author,
  duration,
  category,
  rating,
  isPremium = false,
  imageUrl,
  description
}: AudioCardProps) {
  const navigate = useNavigate();
  return (
    <Card className="bg-gradient-card border-border hover:shadow-card transition-all duration-300 hover:scale-[1.02] overflow-hidden group">
      <div className="relative">
        {/* Audio Cover Image */}
        <div className="aspect-square bg-gradient-primary/20 relative overflow-hidden">
          {imageUrl ? (
            <img 
              src={imageUrl} 
              alt={title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
          ) : (
            <div className="flex items-center justify-center h-full">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center">
                <Play className="w-8 h-8 text-primary" />
              </div>
            </div>
          )}
          
          {/* Premium Badge */}
          {isPremium && (
            <div className="absolute top-2 right-2 bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full font-medium">
              Premium
            </div>
          )}

          {/* Play Button Overlay */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <Button variant="player" size="player" className="animate-pulse-glow">
              <Play className="w-6 h-6" fill="currentColor" />
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 space-y-3">
          {/* Category */}
          <div className="text-xs text-primary font-medium uppercase tracking-wide">
            {category}
          </div>

          {/* Title & Author */}
          <div className="space-y-1">
            <h3 className="font-semibold text-foreground line-clamp-2 leading-tight">
              {title}
            </h3>
            <p className="text-sm text-muted-foreground">
              by {author}
            </p>
          </div>

          {/* Description */}
          {description && (
            <p className="text-sm text-muted-foreground line-clamp-2">
              {description}
            </p>
          )}

          {/* Rating & Duration */}
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span>{rating}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{duration}</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2 pt-2">
            <Button 
              variant="default" 
              size="sm" 
              className="flex-1"
              onClick={() => navigate(`/player/${id || title.toLowerCase().replace(/\s+/g, '-')}`)}
            >
              <Play className="w-4 h-4" />
              Play
            </Button>
            <Button variant="audio" size="sm">
              <Download className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}