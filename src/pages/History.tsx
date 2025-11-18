import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Play, Trash2, Clock } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { formatDistanceToNow } from "date-fns";

interface HistoryItem {
  id: string;
  played_at: string;
  audio_content: {
    id: string;
    title: string;
    author: string;
    duration: string;
    image_url: string | null;
    category: string;
  };
}

export default function History() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchHistory();
    }
  }, [user]);

  const fetchHistory = async () => {
    try {
      const { data, error } = await supabase
        .from("listening_history")
        .select(`
          id,
          played_at,
          audio_content:audio_content_id (
            id,
            title,
            author,
            duration,
            image_url,
            category
          )
        `)
        .eq("user_id", user?.id)
        .order("played_at", { ascending: false })
        .limit(50);

      if (error) throw error;

      setHistory(data as HistoryItem[]);
    } catch (error) {
      console.error("Error fetching history:", error);
      toast.error("Failed to load listening history");
    } finally {
      setLoading(false);
    }
  };

  const deleteHistoryItem = async (id: string) => {
    try {
      const { error } = await supabase
        .from("listening_history")
        .delete()
        .eq("id", id);

      if (error) throw error;

      setHistory(history.filter((item) => item.id !== id));
      toast.success("Removed from history");
    } catch (error) {
      console.error("Error deleting history item:", error);
      toast.error("Failed to remove item");
    }
  };

  const clearAllHistory = async () => {
    try {
      const { error } = await supabase
        .from("listening_history")
        .delete()
        .eq("user_id", user?.id);

      if (error) throw error;

      setHistory([]);
      toast.success("History cleared");
    } catch (error) {
      console.error("Error clearing history:", error);
      toast.error("Failed to clear history");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="max-w-4xl mx-auto p-6">
        {/* Header */}
        <div className="mb-6">
          <Button
            variant="ghost"
            onClick={() => navigate("/home")}
            className="mb-4"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Home
          </Button>
          
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Listening History</h1>
              <p className="text-muted-foreground mt-1">
                {history.length} {history.length === 1 ? "item" : "items"} played
              </p>
            </div>
            
            {history.length > 0 && (
              <Button
                variant="outline"
                onClick={clearAllHistory}
                className="text-destructive hover:text-destructive"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Clear All
              </Button>
            )}
          </div>
        </div>

        {/* History List */}
        {history.length === 0 ? (
          <Card className="p-12">
            <div className="text-center">
              <Clock className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">
                No Listening History
              </h3>
              <p className="text-muted-foreground mb-6">
                Your listening history will appear here
              </p>
              <Button onClick={() => navigate("/home")}>
                Explore Content
              </Button>
            </div>
          </Card>
        ) : (
          <div className="space-y-4">
            {history.map((item) => (
              <Card key={item.id} className="overflow-hidden hover:border-primary/30 transition-colors">
                <CardContent className="p-4">
                  <div className="flex gap-4">
                    {/* Thumbnail */}
                    <div className="flex-shrink-0">
                      {item.audio_content.image_url ? (
                        <img
                          src={item.audio_content.image_url}
                          alt={item.audio_content.title}
                          className="w-20 h-20 rounded-lg object-cover"
                        />
                      ) : (
                        <div className="w-20 h-20 rounded-lg bg-gradient-primary/10 flex items-center justify-center">
                          <Play className="w-8 h-8 text-primary" />
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-foreground line-clamp-1">
                        {item.audio_content.title}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-1">
                        {item.audio_content.author}
                      </p>
                      <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {item.audio_content.duration}
                        </span>
                        <span>{item.audio_content.category}</span>
                        <span>
                          Played {formatDistanceToNow(new Date(item.played_at), { addSuffix: true })}
                        </span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2">
                      <Button
                        size="icon"
                        variant="outline"
                        onClick={() => navigate(`/player/${item.audio_content.id}`)}
                      >
                        <Play className="w-4 h-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => deleteHistoryItem(item.id)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
