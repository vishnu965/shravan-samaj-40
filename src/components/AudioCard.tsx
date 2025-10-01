import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Download, Clock, Star, Lock } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { PremiumLock } from "./PremiumLock";
import { useSubscription } from "@/hooks/useSubscription";
import { useTranslations } from "@/hooks/useTranslations";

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
  const { hasAccess } = useSubscription();
  const { t } = useTranslations();

  const canAccess = hasAccess(isPremium ? 'premium' : 'basic');
  return (
    <Card className="bg-card border border-border/50 hover:border-primary/30 hover:shadow-card-hover transition-all duration-300 overflow-hidden group rounded-2xl">
      <div className="relative">
        {/* Audio Cover Image */}
        <div className="aspect-[3/4] bg-gradient-hero relative overflow-hidden">
          {imageUrl ? (
            <img 
              src={imageUrl} 
              alt={title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="flex items-center justify-center h-full bg-gradient-primary/10">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center">
                <Play className="w-8 h-8 text-primary" />
              </div>
            </div>
          )}
          
          {/* Premium Badge */}
          {isPremium && (
            <div className="absolute top-3 right-3 bg-gradient-primary text-primary-foreground text-xs px-3 py-1.5 rounded-full font-bold shadow-lg">
              {t('premium')}
            </div>
          )}

          {/* Play Button Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            {canAccess ? (
              <Button 
                size="icon"
                className="w-14 h-14 rounded-full bg-gradient-primary hover:scale-110 transition-transform shadow-primary"
                onClick={() => navigate(`/player/${id || title.toLowerCase().replace(/\s+/g, '-')}`)}
              >
                <Play className="w-6 h-6 ml-0.5" fill="currentColor" />
              </Button>
            ) : (
              <Button 
                size="icon"
                className="w-14 h-14 rounded-full bg-gradient-primary hover:scale-110 transition-transform shadow-primary"
                onClick={() => navigate('/subscription')}
              >
                <Lock className="w-6 h-6" />
              </Button>
            )}
          </div>
          
          {/* Gradient Overlay */}
          <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
        </div>

        {/* Content */}
        <div className="p-3 space-y-2 relative">
          {/* Premium Lock Overlay */}
          {isPremium && !canAccess && (
            <div className="absolute inset-0 bg-black/90 backdrop-blur-sm rounded-b-2xl flex items-center justify-center z-10">
              <div className="text-center">
                <Lock className="w-6 h-6 text-primary mx-auto mb-1" />
                <p className="text-xs text-muted-foreground">{t('premium')}</p>
              </div>
            </div>
          )}

          {/* Title */}
          <h3 className="font-semibold text-foreground line-clamp-2 leading-tight text-sm">
            {title}
          </h3>
          
          {/* Author */}
          <p className="text-xs text-muted-foreground line-clamp-1">
            {author}
          </p>

          {/* Rating & Duration */}
          <div className="flex items-center justify-between text-xs text-muted-foreground pt-1">
            <div className="flex items-center gap-1">
              <Star className="w-3 h-3 fill-primary text-primary" />
              <span>{rating}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              <span>{duration}</span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}