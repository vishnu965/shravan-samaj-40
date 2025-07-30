import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  User,
  Download,
  History,
  Heart,
  Settings,
  Crown,
  Play,
  Clock,
  Trash2
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import BottomNavigation from "@/components/BottomNavigation";

export default function MySpace() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  // Mock data for user activities
  const [downloads] = useState([
    {
      id: "1",
      title: "Sample Audio 1",
      author: "Author 1",
      duration: "15:30",
      downloadedAt: "2024-01-15"
    },
    {
      id: "2", 
      title: "Sample Audio 2",
      author: "Author 2",
      duration: "22:45",
      downloadedAt: "2024-01-14"
    }
  ]);

  const [watchHistory] = useState([
    {
      id: "1",
      title: "Recently Played Audio",
      author: "Author Name",
      duration: "18:20",
      watchedAt: "2024-01-15",
      progress: 75
    },
    {
      id: "2",
      title: "Another Audio",
      author: "Another Author", 
      duration: "25:15",
      watchedAt: "2024-01-14",
      progress: 100
    }
  ]);

  const [favorites] = useState([
    {
      id: "1",
      title: "Favorite Audio 1",
      author: "Favorite Author",
      duration: "20:10",
      rating: 4.8
    }
  ]);

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center pb-20">
        <Card className="p-6 text-center">
          <User className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
          <h2 className="text-lg font-semibold mb-2">Login Required</h2>
          <p className="text-muted-foreground mb-4">Please login to access your space</p>
          <Button onClick={() => navigate('/auth')}>Login</Button>
        </Card>
        <BottomNavigation />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="sticky top-0 bg-background/95 backdrop-blur-sm z-30 px-4 py-3">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold">My Space</h1>
          <Button variant="ghost" size="icon" onClick={() => navigate('/content-manager')}>
            <Settings className="w-5 h-5" />
          </Button>
        </div>
      </header>

      {/* Profile Section */}
      <section className="px-4 py-6">
        <Card className="p-6">
          <div className="flex items-center gap-4">
            <Avatar className="w-16 h-16">
              <AvatarImage src="/placeholder.svg" />
              <AvatarFallback className="bg-primary/20 text-primary text-lg">
                {user.email?.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h2 className="text-lg font-semibold">{user.email}</h2>
              <p className="text-sm text-muted-foreground">Free User</p>
              <Badge variant="outline" className="mt-1">
                <Crown className="w-3 h-3 mr-1" />
                Upgrade to Premium
              </Badge>
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-4 mt-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{downloads.length}</div>
              <div className="text-xs text-muted-foreground">Downloads</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{watchHistory.length}</div>
              <div className="text-xs text-muted-foreground">Listened</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{favorites.length}</div>
              <div className="text-xs text-muted-foreground">Favorites</div>
            </div>
          </div>
        </Card>
      </section>

      {/* Activity Tabs */}
      <section className="px-4">
        <Tabs defaultValue="downloads" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="downloads">Downloads</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
            <TabsTrigger value="favorites">Favorites</TabsTrigger>
          </TabsList>
          
          <TabsContent value="downloads" className="space-y-3 mt-4">
            {downloads.map((item) => (
              <Card key={item.id} className="p-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-primary/5 rounded-lg flex items-center justify-center">
                    <Download className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold truncate">{item.title}</h4>
                    <p className="text-sm text-muted-foreground">{item.author}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">{item.duration}</span>
                      </div>
                      <span className="text-xs text-muted-foreground">Downloaded: {item.downloadedAt}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="icon" variant="ghost" onClick={() => navigate(`/player/${item.id}`)}>
                      <Play className="w-4 h-4" />
                    </Button>
                    <Button size="icon" variant="ghost">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </TabsContent>
          
          <TabsContent value="history" className="space-y-3 mt-4">
            {watchHistory.map((item) => (
              <Card key={item.id} className="p-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500/20 to-blue-500/5 rounded-lg flex items-center justify-center">
                    <History className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold truncate">{item.title}</h4>
                    <p className="text-sm text-muted-foreground">{item.author}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">{item.duration}</span>
                      </div>
                      <span className="text-xs text-muted-foreground">Watched: {item.watchedAt}</span>
                    </div>
                    <div className="mt-2">
                      <div className="w-full bg-muted rounded-full h-1">
                        <div 
                          className="bg-primary h-1 rounded-full" 
                          style={{ width: `${item.progress}%` }}
                        ></div>
                      </div>
                      <span className="text-xs text-muted-foreground">{item.progress}% completed</span>
                    </div>
                  </div>
                  <Button size="icon" variant="ghost" onClick={() => navigate(`/player/${item.id}`)}>
                    <Play className="w-4 h-4" />
                  </Button>
                </div>
              </Card>
            ))}
          </TabsContent>
          
          <TabsContent value="favorites" className="space-y-3 mt-4">
            {favorites.map((item) => (
              <Card key={item.id} className="p-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-red-500/20 to-pink-500/5 rounded-lg flex items-center justify-center">
                    <Heart className="w-5 h-5 text-red-500 fill-current" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold truncate">{item.title}</h4>
                    <p className="text-sm text-muted-foreground">{item.author}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">{item.duration}</span>
                      </div>
                      <span className="text-xs text-muted-foreground">Rating: {item.rating}</span>
                    </div>
                  </div>
                  <Button size="icon" variant="ghost" onClick={() => navigate(`/player/${item.id}`)}>
                    <Play className="w-4 h-4" />
                  </Button>
                </div>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </section>

      {/* Sign Out Button */}
      <section className="px-4 py-6">
        <Button 
          variant="outline" 
          className="w-full"
          onClick={signOut}
        >
          Sign Out
        </Button>
      </section>

      <BottomNavigation />
    </div>
  );
}