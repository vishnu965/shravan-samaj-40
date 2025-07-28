import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CategorySection } from "@/components/CategorySection";
import { AudioPlayer } from "@/components/AudioPlayer";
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

// Sample data
const trendingContent = [
  {
    id: "1",
    title: "Rich Dad Poor Dad Summary",
    author: "Robert Kiyosaki",
    duration: "2h 30m",
    rating: 4.8,
    isPremium: false,
    description: "Key insights from the bestselling financial literacy book"
  },
  {
    id: "2",
    title: "Mahabharata Katha",
    author: "Devdutt Pattanaik",
    duration: "8h 45m",
    rating: 4.9,
    isPremium: true,
    description: "Epic tales from the greatest Indian scripture"
  },
  {
    id: "3",
    title: "UPSC History Marathon",
    author: "Dr. Rajesh Sharma",
    duration: "12h 15m",
    rating: 4.7,
    isPremium: true,
    description: "Complete Indian history for civil services preparation"
  },
  {
    id: "4",
    title: "Motivational Stories",
    author: "Sandeep Maheshwari",
    duration: "1h 20m",
    rating: 4.6,
    isPremium: false,
    description: "Inspiring stories to transform your mindset"
  },
  {
    id: "5",
    title: "Business Strategy Masterclass",
    author: "Radhakrishnan Pillai",
    duration: "3h 45m",
    rating: 4.8,
    isPremium: true,
    description: "Learn business strategies from ancient wisdom"
  }
];

const fictionContent = [
  {
    id: "6",
    title: "Premchand Ki Kahaniyan",
    author: "Munshi Premchand",
    duration: "4h 30m",
    rating: 4.9,
    isPremium: false,
    description: "Timeless Hindi stories by the master storyteller"
  },
  {
    id: "7",
    title: "Shantaram",
    author: "Gregory David Roberts",
    duration: "16h 20m",
    rating: 4.7,
    isPremium: true,
    description: "An epic adventure set in the streets of Bombay"
  },
  {
    id: "8",
    title: "Devdas",
    author: "Sarat Chandra Chattopadhyay",
    duration: "6h 15m",
    rating: 4.5,
    isPremium: false,
    description: "The classic tale of love and tragedy"
  }
];

const examPrepContent = [
  {
    id: "9",
    title: "SSC Mathematics Complete",
    author: "Rakesh Yadav",
    duration: "25h 30m",
    rating: 4.8,
    isPremium: true,
    description: "Complete math preparation for SSC exams"
  },
  {
    id: "10",
    title: "English Grammar Mastery",
    author: "Wren & Martin",
    duration: "8h 45m",
    rating: 4.6,
    isPremium: false,
    description: "Master English grammar for competitive exams"
  }
];

export default function Home() {
  const [isPlayerMinimized, setIsPlayerMinimized] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="min-h-screen bg-background pb-32">
      {/* Header */}
      <header className="sticky top-0 bg-background/95 backdrop-blur-sm border-b border-border z-30">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" className="md:hidden">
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
              <Button variant="ghost" size="icon">
                <Bell className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" onClick={() => window.location.href = "/login"}>
                <User className="w-5 h-5" />
              </Button>
              <Button variant="outline" size="sm" onClick={() => window.location.href = "/photos"}>
                Photos
              </Button>
              <Button variant="outline" size="sm" onClick={() => window.location.href = "/pdfs"}>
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
        <CategorySection
          title="Trending Now"
          subtitle="Most popular content this week"
          content={trendingContent}
        />

        <CategorySection
          title="Fiction & Stories"
          subtitle="Immerse yourself in captivating narratives"
          content={fictionContent}
        />

        <CategorySection
          title="Exam Preparation"
          subtitle="Excel in your competitive exams"
          content={examPrepContent}
        />
      </main>

      {/* Audio Player */}
      <AudioPlayer
        isPlaying={isPlaying}
        currentTime={45}
        duration={180}
        volume={75}
        isMinimized={isPlayerMinimized}
        currentTrack={{
          title: "Rich Dad Poor Dad Summary",
          author: "Robert Kiyosaki"
        }}
        onPlayPause={() => setIsPlaying(!isPlaying)}
        onMinimize={() => setIsPlayerMinimized(!isPlayerMinimized)}
      />
    </div>
  );
}