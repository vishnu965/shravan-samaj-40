import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CategorySection } from "@/components/CategorySection";
import { Sidebar } from "@/components/Sidebar";
import { 
  Search, 
  Bell, 
  User, 
  Menu,
  TrendingUp,
  Star,
  Clock,
  Download
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";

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

  return (
    <div className="min-h-screen bg-background pb-32">
      {/* Header */}
      <header className="sticky top-0 bg-background/95 backdrop-blur-sm border-b border-border z-30">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => setIsSidebarOpen(true)}
              >
                <Menu className="w-5 h-5" />
              </Button>
              <h1 className="text-2xl font-bold text-primary">Shravan</h1>
            </div>

            {/* Search Bar */}
            <div className="flex-1 max-w-md mx-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search audiobooks, podcasts, courses..."
                  className="pl-10 bg-muted/50 border-0"
                />
              </div>
            </div>

            {/* User Actions */}
            <div className="flex items-center gap-2">
              <Button 
                variant="ghost" 
                size="icon"
                onClick={() => navigate('/notifications')}
              >
                <Bell className="w-5 h-5" />
              </Button>
              {user ? (
                <Button 
                  variant="ghost" 
                  size="icon"
                  onClick={() => setIsSidebarOpen(true)}
                >
                  <User className="w-5 h-5" />
                </Button>
              ) : (
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => navigate('/auth')}
                >
                  Sign In
                </Button>
              )}
              <Button variant="outline" size="sm" onClick={() => navigate('/photos')}>
                Photos
              </Button>
              <Button variant="outline" size="sm" onClick={() => navigate('/pdfs')}>
                PDFs
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 space-y-8">
        {/* Hero Banner */}
        <section className="relative bg-gradient-card rounded-2xl p-8 overflow-hidden">
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Discover Amazing Audio Content
            </h2>
            <p className="text-muted-foreground mb-6">
              Explore thousands of audiobooks, summaries, and courses in your favorite Indian languages. 
              Learn something new every day.
            </p>
            <div className="flex gap-3">
              <Button className="bg-gradient-primary">
                Start Listening
              </Button>
              <Button variant="outline">
                Browse Categories
              </Button>
            </div>
          </div>
          
          {/* Background decoration */}
          <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-primary/10 to-transparent" />
        </section>

        {/* Quick Stats */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-gradient-card rounded-xl p-4 text-center border border-border">
            <div className="flex items-center justify-center w-10 h-10 bg-primary/20 rounded-full mx-auto mb-2">
              <TrendingUp className="w-5 h-5 text-primary" />
            </div>
            <div className="text-2xl font-bold text-foreground">5000+</div>
            <div className="text-sm text-muted-foreground">Audio Content</div>
          </div>
          
          <div className="bg-gradient-card rounded-xl p-4 text-center border border-border">
            <div className="flex items-center justify-center w-10 h-10 bg-primary/20 rounded-full mx-auto mb-2">
              <Star className="w-5 h-5 text-primary" />
            </div>
            <div className="text-2xl font-bold text-foreground">4.8</div>
            <div className="text-sm text-muted-foreground">Avg Rating</div>
          </div>
          
          <div className="bg-gradient-card rounded-xl p-4 text-center border border-border">
            <div className="flex items-center justify-center w-10 h-10 bg-primary/20 rounded-full mx-auto mb-2">
              <Clock className="w-5 h-5 text-primary" />
            </div>
            <div className="text-2xl font-bold text-foreground">50K+</div>
            <div className="text-sm text-muted-foreground">Hours Listened</div>
          </div>
          
          <div className="bg-gradient-card rounded-xl p-4 text-center border border-border">
            <div className="flex items-center justify-center w-10 h-10 bg-primary/20 rounded-full mx-auto mb-2">
              <Download className="w-5 h-5 text-primary" />
            </div>
            <div className="text-2xl font-bold text-foreground">10+</div>
            <div className="text-sm text-muted-foreground">Languages</div>
          </div>
        </section>

        {/* Content Sections */}
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading content...</p>
          </div>
        ) : (
          <>
            <CategorySection
              title="Trending Now"
              subtitle="Most popular content this week"
              content={getTrendingContent()}
            />

            <CategorySection
              title="Fiction & Stories"
              subtitle="Immerse yourself in captivating narratives"
              content={getFictionContent()}
            />

            <CategorySection
              title="Education"
              subtitle="Excel in your learning journey"
              content={getEducationContent()}
            />
          </>
        )}
      </main>

      {/* Sidebar */}
      <Sidebar 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)} 
      />
    </div>
  );
}