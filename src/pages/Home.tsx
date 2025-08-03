import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CategorySection } from "@/components/CategorySection";
import { TrendingSection } from "@/components/TrendingSection";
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
import { ProfileMenu } from "@/components/ProfileMenu";
import { SearchModal } from "@/components/SearchModal";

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

export default function Home() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [audioContent, setAudioContent] = useState<AudioContent[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  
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

  const getTrendingContent = () => audioContent.filter(item => item.category === 'trending');
  const getContentByCategory = (category: string) => audioContent.filter(item => item.category === category && category !== 'trending').slice(0, 6);
  const getUniqueCategories = () => [...new Set(audioContent.map(item => item.category))].filter(cat => cat !== 'trending').slice(0, 5);

  const isMobile = useIsMobile();

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Mobile Header */}
      <header className="sticky top-0 bg-background/95 backdrop-blur-sm z-30 px-4 py-3">
        <div className="flex items-center gap-3">
          {/* Profile Menu */}
          <ProfileMenu />
          
          {/* Search Bar */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search on Shravan"
              className="pl-10 pr-10 bg-muted/50 border-0 rounded-full cursor-pointer"
              onClick={() => setIsSearchOpen(true)}
              readOnly
            />
            <Button 
              variant="ghost" 
              size="icon" 
              className="absolute right-1 top-1/2 transform -translate-y-1/2"
              onClick={() => setIsSearchOpen(true)}
            >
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
                  <div className="aspect-video relative">
                    {audioContent[0].image_url ? (
                      <img 
                        src={audioContent[0].image_url} 
                        alt={audioContent[0].title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-primary/20 to-primary/5" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 text-white">
                      <h2 className="text-2xl font-bold mb-2">
                        {audioContent[0].title}
                      </h2>
                      <p className="text-white/80">{audioContent[0].author}</p>
                    </div>
                    <Button 
                      size="icon" 
                      className="absolute top-4 right-4 rounded-full bg-white/20 hover:bg-white/30"
                      onClick={() => navigate(`/player/${audioContent[0].id}`)}
                    >
                      <Play className="w-5 h-5 text-white" />
                    </Button>
                    {audioContent[0].is_premium && (
                      <Badge className="absolute top-4 left-4 bg-red-600 text-white text-xs">
                        <Lock className="w-3 h-3 mr-1" />
                        Premium
                      </Badge>
                    )}
                  </div>
                </Card>
              </section>
            )}

            {/* Trending Section */}
            <TrendingSection content={getTrendingContent()} />

            {/* Dynamic Categories from Database */}
            {getUniqueCategories().map((category, index) => {
              const categoryContent = getContentByCategory(category);
              if (categoryContent.length === 0) return null;
              
              const gradients = [
                'from-red-500/20 to-orange-500/20',
                'from-blue-500/20 to-purple-500/20', 
                'from-green-500/20 to-teal-500/20',
                'from-purple-500/20 to-pink-500/20',
                'from-yellow-500/20 to-red-500/20'
              ];

              return (
                <section key={category}>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold">{category}</h3>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => navigate(`/category/${category}`)}
                      className="flex items-center gap-1"
                    >
                      <span className="text-sm">View All</span>
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                    {categoryContent.map((item) => (
                      <Card key={item.id} className="flex-shrink-0 w-36 relative overflow-hidden hover:scale-105 transition-transform duration-200">
                        <div className="aspect-[3/4] relative">
                          {item.image_url ? (
                            <img 
                              src={item.image_url} 
                              alt={item.title}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className={`w-full h-full bg-gradient-to-br ${gradients[index % gradients.length]}`} />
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
                            <h4 className="text-white text-sm font-bold leading-tight">{item.title}</h4>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </section>
              );
            })}
          </>
        )}
      </main>

      {/* Sidebar */}
      <Sidebar 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)} 
      />

      <BottomNavigation />
      
      {/* Search Modal */}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </div>
  );
}