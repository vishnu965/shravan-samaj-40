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
  const heroItem = getTrendingContent()[0] || audioContent[0];

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Mobile Header */}
      <header className="sticky top-0 bg-background/95 backdrop-blur-sm z-30 px-4 py-4">
        <div className="flex items-center gap-3">
          {/* Profile Avatar */}
          <Avatar
            className="w-10 h-10 animate-scale-in cursor-pointer ring-0 focus:outline-none focus:ring-2 focus:ring-primary/50"
            onClick={() => navigate('/my-space')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); navigate('/my-space'); } }}
          >
            <AvatarImage src={user?.user_metadata?.avatar_url} alt="User profile avatar" />
            <AvatarFallback className="bg-primary/20 text-primary">
              <User className="w-5 h-5" />
            </AvatarFallback>
          </Avatar>
          
          {/* Search Bar */}
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search on Shravan"
              className="pl-12 pr-12 bg-muted border-0 rounded-full h-11 cursor-pointer text-foreground placeholder:text-muted-foreground"
              onClick={() => setIsSearchOpen(true)}
              readOnly
            />
            <Button 
              variant="ghost" 
              size="icon" 
              className="absolute right-2 top-1/2 transform -translate-y-1/2 w-8 h-8"
              onClick={() => setIsSearchOpen(true)}
            >
              <Mic className="w-4 h-4 text-muted-foreground" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-4 py-2 space-y-6">
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading content...</p>
          </div>
        ) : (
          <>
            {/* Featured Hero Banner */}
            {heroItem && (
              <section className="animate-zoom-fade-in">
                <Card className="relative overflow-hidden rounded-2xl border-0 shadow-glow">
                  <div className="aspect-[16/10] relative">
                    {heroItem.image_url ? (
                      <img 
                        src={heroItem.image_url} 
                        alt={heroItem.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-hero" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    
                    {/* Premium Lock Badge */}
                    {heroItem.is_premium && (
                      <div className="absolute top-4 left-4">
                        <div className="bg-red-600 text-white px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-lg">
                          <Lock className="w-3 h-3" />
                          Premium
                        </div>
                      </div>
                    )}
                    
                    {/* Highly Recommend Badge */}
                    <div className="absolute top-4 right-4">
                      <div className="bg-green-600 text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-lg">
                        Highly Recommend
                      </div>
                    </div>
                    
                    {/* Content */}
                    <div className="absolute bottom-6 left-4 right-16 text-white">
                    </div>
                    
                    {/* Animated Play Button */}
                    <Button 
                      size="icon" 
                      className="absolute bottom-6 right-4 w-14 h-14 rounded-full bg-white text-black hover:bg-white/90 animate-pulse-play shadow-xl"
                      onClick={() => navigate(`/player/${heroItem.id}`)}
                    >
                      <Play className="w-6 h-6 ml-1" fill="currentColor" />
                    </Button>
                  </div>
                </Card>
              </section>
            )}

            {/* Trending Section */}
            {getTrendingContent().length > 0 && (
              <TrendingSection content={getTrendingContent()} />
            )}

            {/* Dynamic Categories from Database */}
            {getUniqueCategories().map((category, index) => {
              const categoryContent = getContentByCategory(category);
              if (categoryContent.length === 0) return null;
              
              const gradients = [
                'from-red-500/30 to-orange-600/30',
                'from-blue-500/30 to-purple-600/30', 
                'from-green-500/30 to-teal-600/30',
                'from-purple-500/30 to-pink-600/30',
                'from-yellow-500/30 to-red-600/30'
              ];

              return (
                <section key={category} className="animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-foreground">{category}</h3>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => navigate(`/category/${category}`)}
                      className="flex items-center gap-1 text-muted-foreground hover:text-foreground"
                    >
                      <span className="text-sm">View All</span>
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory scroll-smooth">
                    {categoryContent.map((item, itemIndex) => (
                      <Card key={item.id} role="button" tabIndex={0} onClick={() => navigate(`/player/${item.id}`)} className="flex-shrink-0 w-40 relative overflow-hidden hover-scale-sm bg-card border-border rounded-xl shadow-card cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/50 snap-start active:scale-95">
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
                          
                          {/* Premium Lock Badge */}
                          {item.is_premium && (
                            <div className="absolute top-2 left-2">
                              <div className="bg-red-600 text-white px-2 py-1 rounded-md text-xs font-bold flex items-center gap-1">
                                <Lock className="w-3 h-3" />
                              </div>
                            </div>
                          )}
                          
                          {/* Play Button */}
                          <Button 
                            size="icon" 
                            className="absolute bottom-2 right-2 w-10 h-10 rounded-full bg-white text-black hover:bg-white/90 shadow-lg"
                            onClick={() => navigate(`/player/${item.id}`)}
                          >
                            <Play className="w-4 h-4 ml-0.5" fill="currentColor" />
                          </Button>
                          
                          {/* Gradient Overlay */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                          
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