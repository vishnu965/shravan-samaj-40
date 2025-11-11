import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Lock, FileText, ArrowLeft } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useSubscription } from "@/hooks/useSubscription";

interface PDF {
  id: string;
  title: string;
  description: string;
  pdf_url: string;
  thumbnail_url: string;
  is_premium: boolean;
  category: string;
}

export default function PDFs() {
  const [pdfs, setPdfs] = useState<PDF[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { user } = useAuth();
  const { isSubscribed } = useSubscription();

  useEffect(() => {
    fetchPDFs();
  }, []);

  const fetchPDFs = async () => {
    try {
      const { data, error } = await supabase
        .from("pdfs")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setPdfs(data || []);
    } catch (error) {
      console.error("Error fetching PDFs:", error);
    } finally {
      setLoading(false);
    }
  };

  const handlePDFClick = (pdf: PDF) => {
    if (pdf.is_premium && !isSubscribed) {
      navigate("/subscription");
      return;
    }
    navigate(`/pdf-viewer/${pdf.id}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Loading PDFs...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto">
        <Button
          variant="ghost"
          onClick={() => navigate("/home")}
          className="mb-4"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Home
        </Button>
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-foreground">PDF Library</h1>
          {user && (
            <Button onClick={() => navigate("/pdf-manager")}>
              Manage PDFs
            </Button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {pdfs.map((pdf) => (
            <Card
              key={pdf.id}
              className="group cursor-pointer hover:shadow-lg transition-all"
              onClick={() => handlePDFClick(pdf)}
            >
              <CardContent className="p-0">
                <div className="relative aspect-[3/4] overflow-hidden rounded-t-lg bg-muted">
                  {pdf.thumbnail_url ? (
                    <img
                      src={pdf.thumbnail_url}
                      alt={pdf.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <FileText className="w-16 h-16 text-muted-foreground" />
                    </div>
                  )}
                  {pdf.is_premium && !isSubscribed && (
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                      <Lock className="w-10 h-10 text-white" />
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-foreground truncate">
                    {pdf.title}
                  </h3>
                  {pdf.description && (
                    <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                      {pdf.description}
                    </p>
                  )}
                  {pdf.is_premium && (
                    <span className="inline-flex items-center gap-1 mt-2 text-xs text-primary">
                      <Lock className="w-3 h-3" /> Premium
                    </span>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {pdfs.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No PDFs available yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
