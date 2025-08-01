import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Play, Star, Lock } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface AudioContent {
  id: string;
  title: string;
  author: string;
  duration: string;
  rating: number;
  is_premium?: boolean;
  description?: string;
  category: string;
  image_url?: string;
}

export default function CategoryContent() {
  const [content, setContent] = useState<AudioContent[]>([]);
  const [loading, setLoading] = useState(true);
  const { category } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    if (category) {
      fetchCategoryContent();
    }
  }, [category]);

  const fetchCategoryContent = async () => {
    try {
      const { data, error } = await supabase
        .from('audio_content')
        .select('*')
        .eq('category', category)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setContent(data || []);
    } catch (error) {
      console.error('Error fetching category content:', error);
      toast({
        title: "Error",
        description: "Failed to load content",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 bg-background/95 backdrop-blur-sm z-30 px-4 py-3 border-b">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => navigate('/home')}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-lg font-semibold capitalize">{category}</h1>
        </div>
      </header>

      {/* Content Grid */}
      <main className="px-4 py-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {content.map((item) => (
            <Card key={item.id} className="relative overflow-hidden">
              <div className="aspect-[3/4] relative">
                {item.image_url ? (
                  <img 
                    src={item.image_url} 
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-primary/20 to-primary/5" />
                )}
                
                {item.is_premium && (
                  <Badge className="absolute top-2 left-2 bg-red-600 text-white text-xs">
                    <Lock className="w-3 h-3 mr-1" />
                  </Badge>
                )}
                
                <Button 
                  size="icon" 
                  className="absolute bottom-2 right-2 rounded-full bg-white/90 hover:bg-white text-black"
                  onClick={() => navigate(`/player/${item.id}`)}
                >
                  <Play className="w-4 h-4" />
                </Button>
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                
                <div className="absolute bottom-8 left-2 right-2">
                  <h4 className="text-white text-sm font-bold leading-tight mb-1">{item.title}</h4>
                  <p className="text-white/80 text-xs">{item.author}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                      <span className="text-white/80 text-xs">{item.rating}</span>
                    </div>
                    <span className="text-white/60 text-xs">{item.duration}</span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {content.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No content found in this category</p>
          </div>
        )}
      </main>
    </div>
  );
}