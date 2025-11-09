import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Card } from "@/components/ui/card";
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Volume2, 
  Heart,
  MoreHorizontal,
  Minimize2
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface AudioPlayerProps {
  isPlaying?: boolean;
  currentTime?: number;
  duration?: number;
  volume?: number;
  isMinimized?: boolean;
  currentTrack?: {
    title: string;
    author: string;
    imageUrl?: string;
  };
  onPlayPause?: () => void;
  onSeek?: (time: number) => void;
  onVolumeChange?: (volume: number) => void;
  onMinimize?: () => void;
}

export function AudioPlayer({
  isPlaying = false,
  currentTime = 0,
  duration = 100,
  volume = 75,
  isMinimized = false,
  currentTrack = {
    title: "Sample Audio Track",
    author: "Sample Author"
  },
  onPlayPause,
  onSeek,
  onVolumeChange,
  onMinimize
}: AudioPlayerProps) {
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [isLiked, setIsLiked] = useState(false);

  const handleLike = () => {
    setIsLiked(!isLiked);
    toast.success(isLiked ? "Removed from favorites" : "Added to favorites");
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (isMinimized) {
    return (
      <Card className="fixed bottom-4 right-4 bg-gradient-player border-border shadow-card z-50">
        <div className="flex items-center gap-3 p-3">
          <Button variant="player" size="icon" onClick={onPlayPause}>
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </Button>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground truncate">
              {currentTrack.title}
            </p>
          </div>
          <Button variant="ghost" size="icon" onClick={onMinimize}>
            <Minimize2 className="w-4 h-4" />
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Card className="fixed bottom-0 left-0 right-0 bg-gradient-player border-t border-border shadow-card z-40">
      <div className="p-4 space-y-4">
        {/* Progress Bar */}
        <div className="space-y-2">
          <Slider
            value={[currentTime]}
            max={duration}
            step={1}
            onValueChange={(value) => onSeek?.(value[0])}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {/* Track Info */}
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <div className="w-12 h-12 bg-gradient-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
              {currentTrack.imageUrl ? (
                <img 
                  src={currentTrack.imageUrl} 
                  alt={currentTrack.title}
                  className="w-full h-full object-cover rounded-lg"
                />
              ) : (
                <Play className="w-6 h-6 text-primary" />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <h4 className="font-medium text-foreground truncate">
                {currentTrack.title}
              </h4>
              <p className="text-sm text-muted-foreground truncate">
                {currentTrack.author}
              </p>
            </div>
          </div>

          {/* Main Controls */}
          <div className="flex items-center gap-2">
            <Button variant="audio" size="icon">
              <SkipBack className="w-5 h-5" />
            </Button>
            
            <Button variant="player" size="player" onClick={onPlayPause}>
              {isPlaying ? (
                <Pause className="w-6 h-6" fill="currentColor" />
              ) : (
                <Play className="w-6 h-6" fill="currentColor" />
              )}
            </Button>
            
            <Button variant="audio" size="icon">
              <SkipForward className="w-5 h-5" />
            </Button>
          </div>

          {/* Secondary Controls */}
          <div className="hidden md:flex items-center gap-2">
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
            <div className="flex items-center gap-2">
              <Volume2 className="w-4 h-4 text-muted-foreground" />
              <Slider
                value={[volume]}
                max={100}
                step={1}
                onValueChange={(value) => onVolumeChange?.(value[0])}
                className="w-20"
              />
            </div>

            {/* Action Buttons */}
            <Button variant="audio" size="icon" onClick={handleLike}>
              <Heart className={`w-4 h-4 ${isLiked ? 'fill-primary text-primary' : ''}`} />
            </Button>

            <Button variant="audio" size="icon" onClick={onMinimize}>
              <Minimize2 className="w-4 h-4" />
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
  );
}