import { AudioCard } from "./AudioCard";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

interface AudioContent {
  id: string;
  title: string;
  author: string;
  duration: string;
  rating: number;
  isPremium?: boolean;
  description?: string;
  category?: string;
}

interface CategorySectionProps {
  title: string;
  subtitle?: string;
  content: AudioContent[];
  showViewAll?: boolean;
}

export function CategorySection({ 
  title, 
  subtitle, 
  content, 
  showViewAll = true 
}: CategorySectionProps) {
  return (
    <section className="space-y-4">
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-foreground">{title}</h2>
          {subtitle && (
            <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>
          )}
        </div>
        {showViewAll && (
          <Button variant="ghost" size="sm" className="text-primary">
            View All
            <ChevronRight className="w-4 h-4" />
          </Button>
        )}
      </div>

      {/* Content Grid - Horizontal Scroll for mobile, grid for desktop */}
      <div className="flex md:grid overflow-x-auto md:overflow-visible gap-4 pb-4 md:pb-0 scrollbar-hide snap-x snap-mandatory md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {content.map((item) => (
          <div key={item.id} className="flex-shrink-0 w-40 md:w-auto snap-start">
            <AudioCard
              id={item.id}
              title={item.title}
              author={item.author}
              duration={item.duration}
              category={item.category || title}
              rating={item.rating}
              isPremium={item.isPremium}
              description={item.description}
            />
          </div>
        ))}
      </div>
    </section>
  );
}