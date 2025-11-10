import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { toast } from "sonner";
import { ArrowLeft, Plus, Trash2, Edit, FileText } from "lucide-react";

interface PDF {
  id: string;
  title: string;
  description: string;
  pdf_url: string;
  thumbnail_url: string;
  is_premium: boolean;
  category: string;
}

export default function PDFManager() {
  const [pdfs, setPdfs] = useState<PDF[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingPDF, setEditingPDF] = useState<PDF | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    pdf_url: "",
    thumbnail_url: "",
    is_premium: false,
    category: "",
  });
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      fetchPDFs();
    } else {
      navigate("/auth");
    }
  }, [user, navigate]);

  const fetchPDFs = async () => {
    try {
      const { data, error } = await supabase
        .from("pdfs")
        .select("*")
        .eq("created_by", user?.id)
        .order("created_at", { ascending: false });

      if (error) throw error;
      setPdfs(data || []);
    } catch (error) {
      console.error("Error fetching PDFs:", error);
      toast.error("Failed to fetch PDFs");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!formData.title || !formData.pdf_url) {
      toast.error("Title and PDF URL are required");
      return;
    }

    try {
      if (editingPDF) {
        const { error } = await supabase
          .from("pdfs")
          .update(formData)
          .eq("id", editingPDF.id);

        if (error) throw error;
        toast.success("PDF updated successfully");
      } else {
        const { error } = await supabase.from("pdfs").insert({
          ...formData,
          created_by: user?.id,
        });

        if (error) throw error;
        toast.success("PDF added successfully");
      }

      setIsDialogOpen(false);
      resetForm();
      fetchPDFs();
    } catch (error) {
      console.error("Error saving PDF:", error);
      toast.error("Failed to save PDF");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this PDF?")) return;

    try {
      const { error } = await supabase.from("pdfs").delete().eq("id", id);
      if (error) throw error;
      toast.success("PDF deleted successfully");
      fetchPDFs();
    } catch (error) {
      console.error("Error deleting PDF:", error);
      toast.error("Failed to delete PDF");
    }
  };

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      pdf_url: "",
      thumbnail_url: "",
      is_premium: false,
      category: "",
    });
    setEditingPDF(null);
  };

  const openEditDialog = (pdf: PDF) => {
    setEditingPDF(pdf);
    setFormData({
      title: pdf.title,
      description: pdf.description || "",
      pdf_url: pdf.pdf_url,
      thumbnail_url: pdf.thumbnail_url || "",
      is_premium: pdf.is_premium,
      category: pdf.category || "",
    });
    setIsDialogOpen(true);
  };

  const openCreateDialog = () => {
    resetForm();
    setIsDialogOpen(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => navigate("/pdfs-gallery")}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <h1 className="text-4xl font-bold text-foreground">PDF Manager</h1>
          </div>
          <Button onClick={openCreateDialog}>
            <Plus className="w-5 h-5 mr-2" />
            Add PDF
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {pdfs.map((pdf) => (
            <Card key={pdf.id} className="overflow-hidden">
              <CardContent className="p-0">
                <div className="relative aspect-[3/4] bg-muted">
                  {pdf.thumbnail_url ? (
                    <img
                      src={pdf.thumbnail_url}
                      alt={pdf.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <FileText className="w-12 h-12 text-muted-foreground" />
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-foreground truncate mb-2">
                    {pdf.title}
                  </h3>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => openEditDialog(pdf)}
                    >
                      <Edit className="w-4 h-4 mr-1" />
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleDelete(pdf.id)}
                    >
                      <Trash2 className="w-4 h-4 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {pdfs.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No PDFs yet. Add your first PDF!</p>
          </div>
        )}

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {editingPDF ? "Edit PDF" : "Add PDF"}
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="title">Title *</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                />
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                />
              </div>
              <div>
                <Label htmlFor="pdf_url">PDF URL *</Label>
                <Input
                  id="pdf_url"
                  value={formData.pdf_url}
                  onChange={(e) =>
                    setFormData({ ...formData, pdf_url: e.target.value })
                  }
                  placeholder="https://example.com/document.pdf"
                />
              </div>
              <div>
                <Label htmlFor="thumbnail_url">Thumbnail URL (optional)</Label>
                <Input
                  id="thumbnail_url"
                  value={formData.thumbnail_url}
                  onChange={(e) =>
                    setFormData({ ...formData, thumbnail_url: e.target.value })
                  }
                  placeholder="https://example.com/thumbnail.jpg"
                />
              </div>
              <div>
                <Label htmlFor="category">Category</Label>
                <Input
                  id="category"
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                  }
                />
              </div>
              <div className="flex items-center gap-2">
                <Switch
                  id="is_premium"
                  checked={formData.is_premium}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, is_premium: checked })
                  }
                />
                <Label htmlFor="is_premium">Premium Content</Label>
              </div>
              <div className="flex gap-2 justify-end">
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSave}>Save</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
