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
        .order('rating', { ascending: false });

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
    <div className="h-screen flex flex-col overflow-hidden bg-background">
      {/* Mobile Header */}
      <header className="flex-shrink-0 bg-background/98 backdrop-blur-md z-30 px-4 py-3 border-b border-border/50">
        <div className="flex items-center gap-3">
          {/* Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="w-11 h-11"
            onClick={() => setIsSidebarOpen(true)}
          >
            <Menu className="w-5 h-5" />
          </Button>
          
          {/* Profile Avatar */}
          <Avatar
            className="w-11 h-11 cursor-pointer ring-2 ring-primary/20 hover:ring-primary/40 transition-all"
            onClick={() => navigate('/my-space')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); navigate('/my-space'); } }}
          >
            <AvatarImage src={user?.user_metadata?.avatar_url} alt="User profile avatar" />
            <AvatarFallback className="bg-gradient-primary text-primary-foreground font-semibold">
              <User className="w-5 h-5" />
            </AvatarFallback>
          </Avatar>
          
          {/* Search Bar */}
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search shows, podcasts..."
              className="pl-12 pr-12 bg-muted/50 border border-border/50 rounded-full h-11 cursor-pointer text-foreground placeholder:text-muted-foreground hover:border-primary/30 transition-colors"
              onClick={() => setIsSearchOpen(true)}
              readOnly
            />
            <Button 
              variant="ghost" 
              size="icon" 
              className="absolute right-1 top-1/2 transform -translate-y-1/2 w-9 h-9 hover:bg-primary/10 rounded-full"
              onClick={() => setIsSearchOpen(true)}
            >
              <Mic className="w-4 h-4 text-primary" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto px-4 py-4 space-y-6 pb-20">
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
                <Card className="relative overflow-hidden rounded-3xl border border-border/50 shadow-card hover:shadow-card-hover transition-shadow duration-300">
                  <div className="aspect-[16/9] relative">
                    {heroItem.image_url ? (
                      <img 
                        src={heroItem.image_url} 
                        alt={heroItem.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-hero" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                    
                    {/* Premium Lock Badge */}
                    {heroItem.is_premium && (
                      <div className="absolute top-4 left-4 z-10">
                        <div className="bg-gradient-primary text-primary-foreground px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2 shadow-lg backdrop-blur-sm">
                          <Lock className="w-3.5 h-3.5" />
                          PREMIUM
                        </div>
                      </div>
                    )}
                    
                    {/* Content Info */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white space-y-2">
                      <Badge className="bg-primary/20 text-primary border-primary/30 backdrop-blur-sm mb-2">
                        Featured
                      </Badge>
                      <h2 className="text-2xl md:text-3xl font-bold line-clamp-2">
                        {heroItem.title}
                      </h2>
                      <p className="text-sm text-white/80">
                        by {heroItem.author}
                      </p>
                    </div>
                    
                    {/* Animated Play Button */}
                    <Button 
                      size="icon" 
                      className="absolute bottom-6 right-6 w-16 h-16 rounded-full bg-gradient-primary hover:scale-110 shadow-primary transition-all duration-300"
                      onClick={() => navigate(`/player/${heroItem.id}`)}
                    >
                      <Play className="w-7 h-7 ml-1" fill="currentColor" />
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
            {getUniqueCategories().map((category, index) => (
              <CategorySection
                key={category}
                title={category}
                content={getContentByCategory(category).map(item => ({
                  ...item,
                  isPremium: item.is_premium
                }))}
                showViewAll={true}
              />
            ))}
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