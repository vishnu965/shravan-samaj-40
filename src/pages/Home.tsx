import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CategorySection } from "@/components/CategorySection";
import { Sidebar } from "@/components/Sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  Mic,
  User, 
  Menu,
  Play,
  ChevronRight,
  Lock
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useIsMobile } from "@/hooks/use-mobile";
import BottomNavigation from "@/components/BottomNavigation";

interface AudioContent {
  id: string;
  title: string;
  author: string;
  duration: string;
  rating: number;
  is_premium?: boolean;
  description?: string;
  category: string;
}

export default function Home() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [audioContent, setAudioContent] = useState<AudioContent[]>([]);
  const [loading, setLoading] = useState(true);
  
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchAudioContent();
  }, []);

  const fetchAudioContent = async () => {
    try {
      const { data, error } = await supabase
        .from('audio_content')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setAudioContent(data || []);
    } catch (error) {
      console.error('Error fetching audio content:', error);
    } finally {
      setLoading(false);
    }
  };

  const getTrendingContent = () => audioContent.filter(item => item.rating >= 4.5).slice(0, 5);
  const getFictionContent = () => audioContent.filter(item => item.category === 'Fiction').slice(0, 5);
  const getEducationContent = () => audioContent.filter(item => item.category === 'Education').slice(0, 5);

  const isMobile = useIsMobile();

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Mobile Header */}
      <header className="sticky top-0 bg-background/95 backdrop-blur-sm z-30 px-4 py-3">
        <div className="flex items-center gap-3">
          {/* User Avatar */}
          <Avatar className="w-10 h-10">
            <AvatarImage src="/placeholder.svg" />
            <AvatarFallback className="bg-primary/20 text-primary">
              <User className="w-5 h-5" />
            </AvatarFallback>
          </Avatar>
          
          {/* Search Bar */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search on Shravan"
              className="pl-10 pr-10 bg-muted/50 border-0 rounded-full"
            />
            <Button variant="ghost" size="icon" className="absolute right-1 top-1/2 transform -translate-y-1/2">
              <Mic className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-4 py-4 space-y-6">
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading content...</p>
          </div>
        ) : (
          <>
            {/* Featured Content */}
            {audioContent.length > 0 && (
              <section>
                <Card className="relative overflow-hidden rounded-xl">
                  <div className="aspect-video bg-gradient-to-br from-primary/20 to-primary/5 p-6 flex items-end">
                    <div className="text-white">
                      <h2 className="text-2xl font-bold text-foreground mb-2">
                        {audioContent[0].title}
                      </h2>
                      <p className="text-muted-foreground">{audioContent[0].author}</p>
                    </div>
                    <Button 
                      size="icon" 
                      className="absolute top-4 right-4 rounded-full bg-white/20 hover:bg-white/30"
                      onClick={() => navigate(`/player/${audioContent[0].id}`)}
                    >
                      <Play className="w-5 h-5 text-white" />
                    </Button>
                  </div>
                </Card>
              </section>
            )}

            {/* Categories with Horizontal Scroll */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Political & Social Dramas</h3>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </div>
              <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                {audioContent.filter(item => item.category === 'Drama' || item.category === 'Politics').slice(0, 6).map((item) => (
                  <Card key={item.id} className="flex-shrink-0 w-32 relative overflow-hidden">
                    <div className="aspect-square bg-gradient-to-br from-red-500/20 to-orange-500/20 relative">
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
                    </div>
                    <div className="p-2">
                      <h4 className="text-sm font-semibold truncate">{item.title}</h4>
                    </div>
                  </Card>
                ))}
              </div>
            </section>

            <section>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Education & Learning</h3>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </div>
              <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                {getEducationContent().map((item) => (
                  <Card key={item.id} className="flex-shrink-0 w-32 relative overflow-hidden">
                    <div className="aspect-square bg-gradient-to-br from-blue-500/20 to-purple-500/20 relative">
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
                    </div>
                    <div className="p-2">
                      <h4 className="text-sm font-semibold truncate">{item.title}</h4>
                    </div>
                  </Card>
                ))}
              </div>
            </section>

            <section>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Mind Games</h3>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </div>
              <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                {audioContent.filter(item => item.category === 'Thriller' || item.category === 'Mystery').slice(0, 6).map((item) => (
                  <Card key={item.id} className="flex-shrink-0 w-32 relative overflow-hidden">
                    <div className="aspect-square bg-gradient-to-br from-green-500/20 to-teal-500/20 relative">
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
                    </div>
                    <div className="p-2">
                      <h4 className="text-sm font-semibold truncate">{item.title}</h4>
                    </div>
                  </Card>
                ))}
              </div>
            </section>
          </>
        )}
      </main>

      {/* Sidebar */}
      <Sidebar 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)} 
      />

      <BottomNavigation />
    </div>
  );
}