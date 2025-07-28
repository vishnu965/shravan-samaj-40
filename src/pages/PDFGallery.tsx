import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Search, 
  Download, 
  Eye, 
  Share2, 
  FileText, 
  Calendar,
  User,
  BookOpen,
  GraduationCap,
  Briefcase,
  Heart
} from "lucide-react";

// Sample PDF data
const pdfs = [
  {
    id: "1",
    title: "Complete Guide to JavaScript",
    description: "Comprehensive guide covering modern JavaScript concepts and best practices",
    author: "Tech Publishers",
    pages: 450,
    size: "25.2 MB",
    publishDate: "2024-01-15",
    category: "Technology",
    tags: ["javascript", "programming", "web development"],
    downloads: 1234,
    rating: 4.8,
    thumbnail: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=200&h=280&fit=crop"
  },
  {
    id: "2",
    title: "Digital Marketing Strategies",
    description: "Modern approaches to digital marketing in the social media age",
    author: "Marketing Experts",
    pages: 320,
    size: "18.7 MB",
    publishDate: "2024-02-20",
    category: "Business",
    tags: ["marketing", "digital", "strategy"],
    downloads: 856,
    rating: 4.6,
    thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=200&h=280&fit=crop"
  },
  {
    id: "3",
    title: "UPSC History Notes",
    description: "Complete history notes for UPSC civil services preparation",
    author: "Dr. Rajesh Kumar",
    pages: 680,
    size: "42.1 MB",
    publishDate: "2024-01-08",
    category: "Education",
    tags: ["upsc", "history", "civil services"],
    downloads: 2341,
    rating: 4.9,
    thumbnail: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=200&h=280&fit=crop"
  },
  {
    id: "4",
    title: "Machine Learning Fundamentals",
    description: "Introduction to machine learning algorithms and applications",
    author: "AI Research Team",
    pages: 520,
    size: "31.5 MB",
    publishDate: "2024-03-10",
    category: "Technology",
    tags: ["machine learning", "ai", "algorithms"],
    downloads: 1876,
    rating: 4.7,
    thumbnail: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=200&h=280&fit=crop"
  },
  {
    id: "5",
    title: "Financial Planning Guide",
    description: "Personal finance management and investment strategies",
    author: "Finance Advisors",
    pages: 280,
    size: "15.3 MB",
    publishDate: "2024-02-05",
    category: "Business",
    tags: ["finance", "investment", "planning"],
    downloads: 934,
    rating: 4.5,
    thumbnail: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=200&h=280&fit=crop"
  },
  {
    id: "6",
    title: "Advanced Physics Concepts",
    description: "Higher secondary physics concepts with detailed explanations",
    author: "Physics Academy",
    pages: 390,
    size: "28.9 MB",
    publishDate: "2024-01-25",
    category: "Education",
    tags: ["physics", "science", "concepts"],
    downloads: 1567,
    rating: 4.8,
    thumbnail: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=200&h=280&fit=crop"
  }
];

const categories = ["All", "Technology", "Business", "Education"];

const getCategoryIcon = (category: string) => {
  switch (category) {
    case "Technology":
      return BookOpen;
    case "Business":
      return Briefcase;
    case "Education":
      return GraduationCap;
    default:
      return FileText;
  }
};

export default function PDFGallery() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedPdf, setSelectedPdf] = useState<typeof pdfs[0] | null>(null);

  const filteredPdfs = pdfs.filter(pdf => {
    const matchesSearch = pdf.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         pdf.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         pdf.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === "All" || pdf.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleDownload = (pdf: typeof pdfs[0]) => {
    // In a real app, this would trigger the actual download
    console.log(`Downloading ${pdf.title}`);
  };

  const handlePreview = (pdf: typeof pdfs[0]) => {
    setSelectedPdf(pdf);
  };

  if (selectedPdf) {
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
                  onClick={() => setSelectedPdf(null)}
                >
                  <FileText className="w-5 h-5" />
                </Button>
                <h1 className="text-xl font-bold text-foreground">PDF Preview</h1>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                  <Heart className="w-4 h-4 mr-2" />
                  Like
                </Button>
                <Button variant="outline" size="sm">
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </Button>
                <Button 
                  className="bg-gradient-primary" 
                  size="sm"
                  onClick={() => handleDownload(selectedPdf)}
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </Button>
              </div>
            </div>
          </div>
        </header>

        {/* PDF Detail */}
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <Card className="bg-gradient-card border-border">
                  <div className="p-8 text-center">
                    <div className="w-32 h-32 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                      <FileText className="w-16 h-16 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-4">
                      PDF Preview
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      PDF preview functionality would be implemented here with a proper PDF viewer component.
                    </p>
                    <Button 
                      className="bg-gradient-primary"
                      onClick={() => handleDownload(selectedPdf)}
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download to View
                    </Button>
                  </div>
                </Card>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-2">
                    {selectedPdf.title}
                  </h2>
                  <p className="text-muted-foreground mb-4">
                    {selectedPdf.description}
                  </p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                    <User className="w-4 h-4" />
                    {selectedPdf.author}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    {new Date(selectedPdf.publishDate).toLocaleDateString()}
                  </div>
                </div>

                <div>
                  <Badge variant="secondary" className="mb-4">
                    {selectedPdf.category}
                  </Badge>
                  <div className="space-y-2">
                    <h3 className="font-semibold text-foreground">Tags</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedPdf.tags.map((tag) => (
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
                        {selectedPdf.pages}
                      </div>
                      <div className="text-sm text-muted-foreground">Pages</div>
                    </Card>
                    <Card className="p-4 text-center bg-gradient-card border-border">
                      <div className="text-2xl font-bold text-foreground">
                        {selectedPdf.size}
                      </div>
                      <div className="text-sm text-muted-foreground">Size</div>
                    </Card>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <Card className="p-4 text-center bg-gradient-card border-border">
                      <div className="text-2xl font-bold text-foreground">
                        {selectedPdf.downloads}
                      </div>
                      <div className="text-sm text-muted-foreground">Downloads</div>
                    </Card>
                    <Card className="p-4 text-center bg-gradient-card border-border">
                      <div className="text-2xl font-bold text-foreground">
                        {selectedPdf.rating}
                      </div>
                      <div className="text-sm text-muted-foreground">Rating</div>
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
            <h1 className="text-2xl font-bold text-primary">PDF Gallery</h1>
            
            <div className="flex items-center gap-3">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search PDFs..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 w-64 bg-muted/50 border-0"
                />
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
            {filteredPdfs.length} PDF{filteredPdfs.length !== 1 ? 's' : ''} found
          </p>
        </div>

        {/* PDF Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredPdfs.map((pdf) => {
            const CategoryIcon = getCategoryIcon(pdf.category);
            
            return (
              <Card 
                key={pdf.id} 
                className="group cursor-pointer bg-gradient-card border-border hover:shadow-primary transition-all duration-300"
              >
                <div className="p-6">
                  {/* PDF Icon */}
                  <div className="w-16 h-20 bg-primary/20 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform duration-300">
                    <FileText className="w-8 h-8 text-primary" />
                  </div>
                  
                  <div className="text-center mb-4">
                    <h3 className="font-semibold text-foreground mb-2 line-clamp-2">
                      {pdf.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      by {pdf.author}
                    </p>
                    <Badge variant="secondary" className="mb-2">
                      <CategoryIcon className="w-3 h-3 mr-1" />
                      {pdf.category}
                    </Badge>
                  </div>

                  <div className="space-y-2 text-xs text-muted-foreground mb-4">
                    <div className="flex justify-between">
                      <span>Pages:</span>
                      <span>{pdf.pages}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Size:</span>
                      <span>{pdf.size}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Downloads:</span>
                      <span>{pdf.downloads}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Rating:</span>
                      <span>{pdf.rating}/5</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="flex-1"
                      onClick={() => handlePreview(pdf)}
                    >
                      <Eye className="w-3 h-3 mr-1" />
                      Preview
                    </Button>
                    <Button 
                      className="flex-1 bg-gradient-primary" 
                      size="sm"
                      onClick={() => handleDownload(pdf)}
                    >
                      <Download className="w-3 h-3 mr-1" />
                      Download
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {filteredPdfs.length === 0 && (
          <div className="text-center py-12">
            <FileText className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No PDFs found matching your criteria.</p>
          </div>
        )}
      </main>
    </div>
  );
}