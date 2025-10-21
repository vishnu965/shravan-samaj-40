import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Headphones, Music, Radio, Sparkles, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Switch } from "@/components/ui/switch";

export default function Onboarding() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    if (user) {
      navigate('/home');
    }
  }, [user, navigate]);

  return (
    <div className="min-h-screen bg-background flex flex-col relative overflow-hidden">
      {/* Theme Toggle - Top Right */}
      <div className="absolute top-4 right-4 z-10 flex items-center gap-2 bg-card/50 backdrop-blur-sm rounded-full p-2 border border-border">
        {theme === 'dark' ? (
          <Moon className="w-4 h-4 text-muted-foreground" />
        ) : (
          <Sun className="w-4 h-4 text-muted-foreground" />
        )}
        <Switch 
          checked={theme === 'dark'} 
          onCheckedChange={(checked) => setTheme(checked ? 'dark' : 'light')}
          className="data-[state=checked]:bg-primary"
        />
      </div>

      {/* Animated Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-primary/5 -z-10" />
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 pb-20">
        <div className="w-full max-w-md space-y-10 text-center">
          {/* Logo/Brand */}
          <div className="space-y-4 animate-zoom-fade-in">
            <div className="inline-flex items-center justify-center w-28 h-28 bg-gradient-primary rounded-3xl shadow-glow animate-pulse-play">
              <Headphones className="w-14 h-14 text-white" />
            </div>
            <h1 className="text-5xl font-bold tracking-tight bg-gradient-to-r from-primary via-primary-glow to-primary bg-clip-text text-transparent">
              Shravan
            </h1>
            <p className="text-lg text-muted-foreground max-w-sm mx-auto">
              Discover endless stories, podcasts, and audiobooks in your language
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-3 gap-4 my-8 animate-slide-up">
            <Card className="bg-card/50 backdrop-blur-sm border-border/50 hover-scale">
              <CardContent className="p-6 flex flex-col items-center gap-2">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Music className="w-6 h-6 text-primary" />
                </div>
                <span className="text-sm font-medium">10,000+ Stories</span>
              </CardContent>
            </Card>

            <Card className="bg-card/50 backdrop-blur-sm border-border/50 hover-scale">
              <CardContent className="p-6 flex flex-col items-center gap-2">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Radio className="w-6 h-6 text-primary" />
                </div>
                <span className="text-sm font-medium">10+ Languages</span>
              </CardContent>
            </Card>

            <Card className="bg-card/50 backdrop-blur-sm border-border/50 hover-scale">
              <CardContent className="p-6 flex flex-col items-center gap-2">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-primary" />
                </div>
                <span className="text-sm font-medium">Premium Quality</span>
              </CardContent>
            </Card>
          </div>

          {/* CTA Button */}
          <div className="space-y-3">
            <Button
              onClick={() => navigate("/auth")}
              size="lg"
              className="w-full text-lg h-14 bg-gradient-primary hover:opacity-90 transition-all shadow-glow font-semibold"
            >
              Get Started
            </Button>
            <p className="text-xs text-muted-foreground">
              Join thousands of listeners discovering amazing content
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="pb-6 text-center text-sm text-muted-foreground">
        <p>© 2024 Shravan. All rights reserved.</p>
      </div>
    </div>
  );
}
