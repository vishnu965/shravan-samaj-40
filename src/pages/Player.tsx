import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Volume2, 
  Heart,
  ArrowLeft,
  Share,
  Star
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { toast as sonnerToast } from "sonner";

interface AudioContent {
  id: string;
  title: string;
  author: string;
  description: string;
  duration: string;
  rating: number;
  is_premium: boolean;
  category: string;
  audio_url?: string;
  image_url?: string;
}

export default function Player() {
  const [content, setContent] = useState<AudioContent | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(75);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [loading, setLoading] = useState(true);
  const [isLiked, setIsLiked] = useState(false);
  
  const audioRef = useRef<HTMLAudioElement>(null);
  const navigate = useNavigate();
  const { id } = useParams();
  const { toast } = useToast();
  const { user } = useAuth();

  useEffect(() => {
    if (id) {
      fetchContent(id);
    }
  }, [id]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration);
    const handleEnded = () => setIsPlaying(false);

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', updateDuration);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', updateDuration);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [content]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume / 100;
    }
  }, [volume]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackSpeed;
    }
  }, [playbackSpeed]);

  const fetchContent = async (contentId: string) => {
    try {
      const { data, error } = await supabase
        .from('audio_content')
        .select('*')
        .eq('id', contentId)
        .maybeSingle();

      if (error) throw error;
      if (!data) {
        toast({
          title: "Content not found",
          description: "The requested audio content could not be found",
          variant: "destructive",
        });
        navigate('/home');
        return;
      }

      // Generate audio URL from storage if audio_url is not a full URL
      let audioUrl = data.audio_url;
      if (audioUrl && !audioUrl.startsWith('http')) {
        // Get public URL from storage
        const { data: urlData } = supabase.storage
          .from('audio_files')
          .getPublicUrl(audioUrl);
        audioUrl = urlData.publicUrl;
      }

      setContent({ ...data, audio_url: audioUrl });
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to load audio content",
        variant: "destructive",
      });
      navigate('/home');
    } finally {
      setLoading(false);
    }
  };

  const togglePlayPause = async () => {
    if (!audioRef.current) {
      toast({
        title: "Player error",
        description: "Audio player is not ready. Please try again.",
        variant: "destructive",
      });
      return;
    }

    if (!content?.audio_url) {
      toast({
        title: "No audio file",
        description: "This content doesn't have an audio file uploaded yet.",
        variant: "destructive",
      });
      return;
    }

    try {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        // Make sure the audio source is set
        if (audioRef.current.src !== content.audio_url) {
          audioRef.current.src = content.audio_url;
        }
        await audioRef.current.play();
        setIsPlaying(true);
        
        // Track listening history when user starts playing
        if (user && content?.id) {
          trackListeningHistory(content.id);
        }
      }
    } catch (error: any) {
      console.error("Playback error:", error);
      toast({
        title: "Playback error",
        description: "Could not play the audio file. Please check the file format.",
        variant: "destructive",
      });
      setIsPlaying(false);
    }
  };

  const trackListeningHistory = async (audioContentId: string) => {
    try {
      await supabase
        .from('listening_history')
        .insert({
          user_id: user?.id,
          audio_content_id: audioContentId,
          played_at: new Date().toISOString()
        });
    } catch (error) {
      // Silently fail - don't disrupt playback if history tracking fails
      console.error("Error tracking listening history:", error);
    }
  };

  const handleSeek = (value: number[]) => {
    if (audioRef.current) {
      audioRef.current.currentTime = value[0];
      setCurrentTime(value[0]);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleLike = () => {
    setIsLiked(!isLiked);
    sonnerToast.success(isLiked ? "Removed from favorites" : "Added to favorites");
  };


  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading player...</p>
        </div>
      </div>
    );
  }

  if (!content) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground">Content not found</p>
        </div>
      </div>
    );
  }

  const totalDuration = duration || 0;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 bg-background/95 backdrop-blur-sm border-b border-border z-30">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={() => navigate('/home')}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <h1 className="text-lg font-semibold text-foreground truncate">Now Playing</h1>
          </div>
        </div>
      </header>

      {/* Player Content */}
      <main className="container mx-auto px-4 py-6 max-w-2xl">
        <Card className="bg-gradient-card border-border overflow-hidden">
          {/* Cover Art */}
          <div className="aspect-square bg-gradient-primary/20 relative overflow-hidden">
            {content.image_url ? (
              <img 
                src={content.image_url} 
                alt={content.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="flex items-center justify-center h-full">
                <div className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center">
                  <Play className="w-12 h-12 text-primary" />
                </div>
              </div>
            )}
            
            {content.is_premium && (
              <Badge className="absolute top-4 right-4 bg-primary">
                Premium
              </Badge>
            )}
          </div>

          {/* Track Info */}
          <div className="p-6 space-y-4">
            <div className="text-center space-y-2">
              <Badge variant="outline" className="text-xs">{content.category}</Badge>
              <h1 className="text-2xl font-bold text-foreground">{content.title}</h1>
              <p className="text-lg text-muted-foreground">by {content.author}</p>
              
              <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span>{content.rating}</span>
                </div>
                <span>{content.duration}</span>
              </div>
            </div>

            {/* Description */}
            {content.description && (
              <p className="text-muted-foreground text-center leading-relaxed">
                {content.description}
              </p>
            )}

            {/* Progress Bar */}
            <div className="space-y-2">
              <Slider
                value={[currentTime]}
                max={totalDuration}
                step={1}
                onValueChange={handleSeek}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(totalDuration)}</span>
              </div>
            </div>

            {/* Main Controls */}
            <div className="flex items-center justify-center gap-4">
              <Button variant="audio" size="icon">
                <SkipBack className="w-5 h-5" />
              </Button>
              
              <Button 
                variant="player" 
                size="player" 
                onClick={togglePlayPause}
                className="w-16 h-16"
                disabled={!content?.audio_url}
              >
                {isPlaying ? (
                  <Pause className="w-8 h-8" fill="currentColor" />
                ) : (
                  <Play className="w-8 h-8" fill="currentColor" />
                )}
              </Button>
              
              <Button variant="audio" size="icon">
                <SkipForward className="w-5 h-5" />
              </Button>
            </div>

            {/* Secondary Controls */}
            <div className="flex items-center justify-between">
              {/* Playback Speed */}
              <Button 
                variant="audio" 
                size="sm"
                onClick={() => {
                  const speeds = [0.5, 0.75, 1, 1.25, 1.5, 2];
                  const currentIndex = speeds.indexOf(playbackSpeed);
                  const nextSpeed = speeds[(currentIndex + 1) % speeds.length];
                  setPlaybackSpeed(nextSpeed);
                }}
              >
                {playbackSpeed}x
              </Button>

              {/* Volume */}
              <div className="flex items-center gap-2 flex-1 max-w-32 mx-4">
                <Volume2 className="w-4 h-4 text-muted-foreground" />
                <Slider
                  value={[volume]}
                  max={100}
                  step={1}
                  onValueChange={(value) => setVolume(value[0])}
                  className="flex-1"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                <Button variant="audio" size="icon" onClick={handleLike}>
                  <Heart className={`w-4 h-4 ${isLiked ? 'fill-primary text-primary' : ''}`} />
                </Button>

                <Button variant="audio" size="icon">
                  <Share className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Audio Visualizer Bars */}
            <div className="flex items-center justify-center gap-1 h-8">
              {Array.from({ length: 20 }).map((_, i) => (
                <div
                  key={i}
                  className={`
                    w-1 bg-primary/60 rounded-full
                    ${isPlaying ? 'animate-wave' : 'h-2'}
                  `}
                  style={{
                    height: isPlaying ? `${Math.random() * 24 + 8}px` : '8px',
                    animationDelay: `${i * 0.1}s`
                  }}
                />
              ))}
            </div>
          </div>
        </Card>
      </main>

      {/* Hidden Audio Element */}
      {content?.audio_url && (
        <audio
          ref={audioRef}
          src={content.audio_url}
          preload="metadata"
        />
      )}
    </div>
  );
}