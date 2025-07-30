import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  Filter,
  Play,
  Clock,
  Star,
  Lock,
  TrendingUp
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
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
  created_at: string;
}

export default function Explore() {
  const [audioContent, setAudioContent] = useState<AudioContent[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchLatestContent();
  }, []);

  const fetchLatestContent = async () => {
    try {
      const { data, error } = await supabase
        .from('audio_content')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(20);

      if (error) throw error;
      setAudioContent(data || []);
    } catch (error) {
      console.error('Error fetching content:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredContent = audioContent.filter(item =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getLatestContent = () => filteredContent.slice(0, 10);
  const getTrendingContent = () => filteredContent.filter(item => item.rating >= 4.0).slice(0, 8);

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="sticky top-0 bg-background/95 backdrop-blur-sm z-30 px-4 py-3">
        <div className="flex items-center gap-3 mb-4">
          <h1 className="text-xl font-bold">Explore</h1>
          <Badge variant="secondary" className="ml-auto">
            <TrendingUp className="w-3 h-3 mr-1" />
            New Updates
          </Badge>
        </div>
        
        {/* Search Bar */}
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search new content..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-muted/50 border-0 rounded-full"
            />
          </div>
          <Button variant="outline" size="icon" className="rounded-full">
            <Filter className="w-4 h-4" />
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-4 py-4 space-y-6">
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading new content...</p>
          </div>
        ) : (
          <>
            {/* Latest Releases */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Latest Releases</h3>
                <Badge variant="outline">Just Added</Badge>
              </div>
              <div className="space-y-3">
                {getLatestContent().map((item) => (
                  <Card key={item.id} className="p-4">
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/5 rounded-lg flex items-center justify-center">
                          {item.is_premium && (
                            <Badge className="absolute -top-1 -right-1 bg-red-600 text-white text-xs p-1">
                              <Lock className="w-2 h-2" />
                            </Badge>
                          )}
                          <Button 
                            size="icon" 
                            className="w-8 h-8 rounded-full"
                            onClick={() => navigate(`/player/${item.id}`)}
                          >
                            <Play className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold truncate">{item.title}</h4>
                        <p className="text-sm text-muted-foreground">{item.author}</p>
                        <div className="flex items-center gap-3 mt-1">
                          <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3 text-muted-foreground" />
                            <span className="text-xs text-muted-foreground">{item.duration}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Star className="w-3 h-3 text-yellow-500" />
                            <span className="text-xs text-muted-foreground">{item.rating}</span>
                          </div>
                          <Badge variant="secondary" className="text-xs">
                            {item.category}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </section>

            {/* Trending Now */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Trending Now</h3>
                <TrendingUp className="w-5 h-5 text-primary" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                {getTrendingContent().map((item) => (
                  <Card key={item.id} className="relative overflow-hidden">
                    <div className="aspect-square bg-gradient-to-br from-orange-500/20 to-pink-500/20 relative">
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
                    <div className="p-3">
                      <h4 className="text-sm font-semibold truncate">{item.title}</h4>
                      <p className="text-xs text-muted-foreground truncate">{item.author}</p>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-1">
                          <Star className="w-3 h-3 text-yellow-500" />
                          <span className="text-xs">{item.rating}</span>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {item.category}
                        </Badge>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </section>
          </>
        )}
      </main>

      <BottomNavigation />
    </div>
  );
}