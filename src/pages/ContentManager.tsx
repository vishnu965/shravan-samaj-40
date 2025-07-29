import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { 
  Plus, 
  Edit, 
  Trash2, 
  Play, 
  Star,
  ArrowLeft,
  Save,
  MoreHorizontal
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/useAuth';
import AudioUploader from '@/components/AudioUploader';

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
  created_at: string;
}

export default function ContentManager() {
  const [content, setContent] = useState<AudioContent[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingContent, setEditingContent] = useState<AudioContent | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    description: '',
    duration: '',
    category: '',
    is_premium: false,
    audio_url: '',
    image_url: ''
  });

  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();

  const categories = [
    'Podcast', 'Audiobook', 'Music', 'News', 'Education', 
    'Entertainment', 'Science', 'Technology', 'Business'
  ];

  useEffect(() => {
    if (user) {
      fetchContent();
    }
  }, [user]);

  const fetchContent = async () => {
    try {
      const { data, error } = await supabase
        .from('audio_content')
        .select('*')
        .eq('created_by', user?.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setContent(data || []);
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to load content",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!user) return;

    if (!formData.title || !formData.author || !formData.duration || !formData.category) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    try {
      const contentData = {
        ...formData,
        created_by: user.id,
        rating: 4.5 // Default rating
      };

      if (editingContent) {
        // Update existing content
        const { error } = await supabase
          .from('audio_content')
          .update(contentData)
          .eq('id', editingContent.id);

        if (error) throw error;

        toast({
          title: "Success",
          description: "Content updated successfully",
        });
      } else {
        // Create new content
        const { error } = await supabase
          .from('audio_content')
          .insert([contentData]);

        if (error) throw error;

        toast({
          title: "Success",
          description: "Content created successfully",
        });
      }

      // Reset form and refresh content
      resetForm();
      setIsDialogOpen(false);
      fetchContent();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to save content",
        variant: "destructive",
      });
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this content?')) return;

    try {
      const { error } = await supabase
        .from('audio_content')
        .delete()
        .eq('id', id);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Content deleted successfully",
      });

      fetchContent();
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to delete content",
        variant: "destructive",
      });
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      author: '',
      description: '',
      duration: '',
      category: '',
      is_premium: false,
      audio_url: '',
      image_url: ''
    });
    setEditingContent(null);
  };

  const openEditDialog = (item: AudioContent) => {
    setEditingContent(item);
    setFormData({
      title: item.title,
      author: item.author,
      description: item.description || '',
      duration: item.duration,
      category: item.category,
      is_premium: item.is_premium,
      audio_url: item.audio_url || '',
      image_url: item.image_url || ''
    });
    setIsDialogOpen(true);
  };

  const openCreateDialog = () => {
    resetForm();
    setIsDialogOpen(true);
  };

  const handleAudioUpload = (audioUrl: string, fileName: string) => {
    setFormData(prev => ({
      ...prev,
      audio_url: audioUrl
    }));
    
    // If title is empty, use filename as title
    if (!formData.title) {
      setFormData(prev => ({
        ...prev,
        title: fileName.replace(/\.[^/.]+$/, "") // Remove file extension
      }));
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="w-96">
          <CardContent className="p-6 text-center">
            <p className="text-muted-foreground">Please sign in to manage content</p>
            <Button className="mt-4" onClick={() => navigate('/auth')}>
              Sign In
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 bg-background/95 backdrop-blur-sm border-b border-border z-30">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" onClick={() => navigate('/home')}>
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <h1 className="text-xl font-bold text-foreground">Content Manager</h1>
            </div>
            
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button onClick={openCreateDialog}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Content
                </Button>
              </DialogTrigger>
              
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>
                    {editingContent ? 'Edit Content' : 'Add New Content'}
                  </DialogTitle>
                </DialogHeader>
                
                <div className="space-y-6 py-4">
                  <Tabs defaultValue="details" className="w-full">
                    <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="details">Content Details</TabsTrigger>
                      <TabsTrigger value="audio">Audio Upload</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="details" className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="title">Title *</Label>
                          <Input
                            id="title"
                            value={formData.title}
                            onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                            placeholder="Enter title"
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="author">Author *</Label>
                          <Input
                            id="author"
                            value={formData.author}
                            onChange={(e) => setFormData(prev => ({ ...prev, author: e.target.value }))}
                            placeholder="Enter author name"
                          />
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="duration">Duration *</Label>
                          <Input
                            id="duration"
                            value={formData.duration}
                            onChange={(e) => setFormData(prev => ({ ...prev, duration: e.target.value }))}
                            placeholder="e.g., 1h 30m"
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="category">Category *</Label>
                          <Select 
                            value={formData.category} 
                            onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select category" />
                            </SelectTrigger>
                            <SelectContent>
                              {categories.map(cat => (
                                <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="description">Description</Label>
                        <Textarea
                          id="description"
                          value={formData.description}
                          onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                          placeholder="Enter description"
                          rows={3}
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="image_url">Image URL (Optional)</Label>
                        <Input
                          id="image_url"
                          value={formData.image_url}
                          onChange={(e) => setFormData(prev => ({ ...prev, image_url: e.target.value }))}
                          placeholder="Enter image URL"
                        />
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          id="is_premium"
                          checked={formData.is_premium}
                          onChange={(e) => setFormData(prev => ({ ...prev, is_premium: e.target.checked }))}
                          className="rounded"
                        />
                        <Label htmlFor="is_premium">Premium Content</Label>
                      </div>
                    </TabsContent>
                    
                    <TabsContent value="audio" className="space-y-4">
                      <AudioUploader
                        onUploadComplete={handleAudioUpload}
                        currentAudioUrl={formData.audio_url}
                        maxFileSizeMB={100}
                        allowedFormats={['.mp3', '.m4a', '.wav', '.ogg', '.aac', '.flac']}
                      />
                      
                      {formData.audio_url && (
                        <div className="space-y-2">
                          <Label>Current Audio URL</Label>
                          <Input
                            value={formData.audio_url}
                            onChange={(e) => setFormData(prev => ({ ...prev, audio_url: e.target.value }))}
                            placeholder="Audio file URL"
                          />
                        </div>
                      )}
                    </TabsContent>
                  </Tabs>
                  
                  <div className="flex justify-end gap-2 pt-4 border-t">
                    <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={handleSave}>
                      <Save className="w-4 h-4 mr-2" />
                      {editingContent ? 'Update' : 'Create'}
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </header>

      {/* Content List */}
      <main className="container mx-auto px-4 py-6">
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading content...</p>
          </div>
        ) : content.length === 0 ? (
          <Card className="text-center py-12">
            <CardContent>
              <p className="text-muted-foreground mb-4">No content found</p>
              <Button onClick={openCreateDialog}>
                <Plus className="w-4 h-4 mr-2" />
                Create your first content
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {content.map((item) => (
              <Card key={item.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 space-y-3">
                      <div className="flex items-start gap-4">
                        {item.image_url && (
                          <div className="w-16 h-16 bg-muted rounded-lg overflow-hidden flex-shrink-0">
                            <img 
                              src={item.image_url} 
                              alt={item.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        )}
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold text-lg truncate">{item.title}</h3>
                            {item.is_premium && (
                              <Badge className="bg-primary">Premium</Badge>
                            )}
                          </div>
                          
                          <p className="text-muted-foreground text-sm mb-2">
                            by {item.author} • {item.category}
                          </p>
                          
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                              <span>{item.rating}</span>
                            </div>
                            <span>{item.duration}</span>
                            <span>{new Date(item.created_at).toLocaleDateString()}</span>
                          </div>
                          
                          {item.description && (
                            <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                              {item.description}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 ml-4">
                      {item.audio_url && (
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => navigate(`/player/${item.id}`)}
                          title="Play"
                        >
                          <Play className="w-4 h-4" />
                        </Button>
                      )}
                      
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => openEditDialog(item)}
                        title="Edit"
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(item.id)}
                        title="Delete"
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
      </main>
    </div>
  );
}