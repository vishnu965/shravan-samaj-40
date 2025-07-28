import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Search, 
  Download, 
  Heart, 
  Share2, 
  Grid3X3, 
  List,
  ArrowLeft,
  Filter
} from "lucide-react";

// Sample photo data using placeholder images
const photos = [
  {
    id: "1",
    title: "Coding Session",
    description: "A productive coding session with modern setup",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=300&fit=crop",
    category: "Technology",
    tags: ["coding", "programming", "workspace"],
    likes: 45,
    downloads: 23
  },
  {
    id: "2",
    title: "Mountain Landscape",
    description: "Beautiful mountain vista during golden hour",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400&h=300&fit=crop",
    category: "Nature",
    tags: ["mountains", "landscape", "sunset"],
    likes: 128,
    downloads: 67
  },
  {
    id: "3",
    title: "Modern Architecture",
    description: "Contemporary building design with glass facade",
    image: "https://images.unsplash.com/photo-1488972685288-c3fd157d7c7a?w=400&h=300&fit=crop",
    category: "Architecture",
    tags: ["building", "modern", "glass"],
    likes: 89,
    downloads: 34
  },
  {
    id: "4",
    title: "Forest Path",
    description: "Peaceful forest trail with dappled sunlight",
    image: "https://images.unsplash.com/photo-1441057206919-63d19fac2369?w=400&h=300&fit=crop",
    category: "Nature",
    tags: ["forest", "trees", "path"],
    likes: 156,
    downloads: 78
  },
  {
    id: "5",
    title: "Urban Night",
    description: "City lights and modern architecture at night",
    image: "https://images.unsplash.com/photo-1449157291145-7efd050a4d0e?w=400&h=300&fit=crop",
    category: "Architecture",
    tags: ["city", "night", "lights"],
    likes: 203,
    downloads: 91
  },
  {
    id: "6",
    title: "Ocean Waves",
    description: "Powerful ocean waves crashing on the shore",
    image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=400&h=300&fit=crop",
    category: "Nature",
    tags: ["ocean", "waves", "beach"],
    likes: 174,
    downloads: 85
  }
];

const categories = ["All", "Nature", "Technology", "Architecture"];

export default function PhotoGallery() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedPhoto, setSelectedPhoto] = useState<typeof photos[0] | null>(null);

  const filteredPhotos = photos.filter(photo => {
    const matchesSearch = photo.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         photo.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === "All" || photo.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  if (selectedPhoto) {
    return (
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="sticky top-0 bg-background/95 backdrop-blur-sm border-b border-border z-30">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Button 
                  variant="ghost" 
                  size="icon"
                  onClick={() => setSelectedPhoto(null)}
                >
                  <ArrowLeft className="w-5 h-5" />
                </Button>
                <h1 className="text-xl font-bold text-foreground">Photo Details</h1>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                  <Heart className="w-4 h-4 mr-2" />
                  {selectedPhoto.likes}
                </Button>
                <Button variant="outline" size="sm">
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </Button>
                <Button className="bg-gradient-primary" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </Button>
              </div>
            </div>
          </div>
        </header>

        {/* Photo Detail */}
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <img
                  src={selectedPhoto.image}
                  alt={selectedPhoto.title}
                  className="w-full h-96 lg:h-[600px] object-cover rounded-2xl shadow-card"
                />
              </div>
              
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-2">
                    {selectedPhoto.title}
                  </h2>
                  <p className="text-muted-foreground">
                    {selectedPhoto.description}
                  </p>
                </div>

                <div>
                  <Badge variant="secondary" className="mb-4">
                    {selectedPhoto.category}
                  </Badge>
                  <div className="space-y-2">
                    <h3 className="font-semibold text-foreground">Tags</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedPhoto.tags.map((tag) => (
                        <Badge key={tag} variant="outline">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <Card className="p-4 text-center bg-gradient-card border-border">
                      <div className="text-2xl font-bold text-foreground">
                        {selectedPhoto.likes}
                      </div>
                      <div className="text-sm text-muted-foreground">Likes</div>
                    </Card>
                    <Card className="p-4 text-center bg-gradient-card border-border">
                      <div className="text-2xl font-bold text-foreground">
                        {selectedPhoto.downloads}
                      </div>
                      <div className="text-sm text-muted-foreground">Downloads</div>
                    </Card>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 bg-background/95 backdrop-blur-sm border-b border-border z-30">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-primary">Photo Gallery</h1>
            
            <div className="flex items-center gap-3">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search photos..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 w-64 bg-muted/50 border-0"
                />
              </div>

              {/* View Mode Toggle */}
              <div className="flex border border-border rounded-lg p-1">
                <Button
                  variant={viewMode === "grid" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                >
                  <Grid3X3 className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                >
                  <List className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        {/* Categories */}
        <div className="mb-8">
          <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
            <TabsList className="grid w-full max-w-md grid-cols-4">
              {categories.map((category) => (
                <TabsTrigger key={category} value={category}>
                  {category}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-muted-foreground">
            {filteredPhotos.length} photo{filteredPhotos.length !== 1 ? 's' : ''} found
          </p>
        </div>

        {/* Photo Grid/List */}
        {viewMode === "grid" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredPhotos.map((photo) => (
              <Card 
                key={photo.id} 
                className="group cursor-pointer overflow-hidden bg-gradient-card border-border hover:shadow-primary transition-all duration-300"
                onClick={() => setSelectedPhoto(photo)}
              >
                <div className="relative">
                  <img
                    src={photo.image}
                    alt={photo.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Badge variant="secondary" className="mb-2">
                      {photo.category}
                    </Badge>
                  </div>
                </div>
                
                <div className="p-4">
                  <h3 className="font-semibold text-foreground mb-1 line-clamp-1">
                    {photo.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {photo.description}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Heart className="w-3 h-3" />
                        {photo.likes}
                      </span>
                      <span className="flex items-center gap-1">
                        <Download className="w-3 h-3" />
                        {photo.downloads}
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredPhotos.map((photo) => (
              <Card 
                key={photo.id} 
                className="group cursor-pointer bg-gradient-card border-border hover:shadow-primary transition-all duration-300"
                onClick={() => setSelectedPhoto(photo)}
              >
                <div className="flex p-4 gap-4">
                  <img
                    src={photo.image}
                    alt={photo.title}
                    className="w-24 h-24 object-cover rounded-lg"
                  />
                  
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold text-foreground">
                        {photo.title}
                      </h3>
                      <Badge variant="secondary">
                        {photo.category}
                      </Badge>
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-3">
                      {photo.description}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex flex-wrap gap-2">
                        {photo.tags.slice(0, 3).map((tag) => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Heart className="w-3 h-3" />
                          {photo.likes}
                        </span>
                        <span className="flex items-center gap-1">
                          <Download className="w-3 h-3" />
                          {photo.downloads}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {filteredPhotos.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No photos found matching your criteria.</p>
          </div>
        )}
      </main>
    </div>
  );
}