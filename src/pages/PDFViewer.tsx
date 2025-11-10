import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

interface PDF {
  id: string;
  title: string;
  description: string;
  pdf_url: string;
}

export default function PDFViewer() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pdf, setPdf] = useState<PDF | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) fetchPDF();
  }, [id]);

  const fetchPDF = async () => {
    try {
      const { data, error } = await supabase
        .from("pdfs")
        .select("*")
        .eq("id", id)
        .single();

      if (error) throw error;
      setPdf(data);
    } catch (error) {
      console.error("Error fetching PDF:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Loading PDF...</p>
      </div>
    );
  }

  if (!pdf) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">PDF not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto p-6">
        <Button
          variant="ghost"
          onClick={() => navigate("/pdfs-gallery")}
          className="mb-6"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to PDFs
        </Button>

        <div className="mb-6">
          <h1 className="text-4xl font-bold text-foreground mb-2">
            {pdf.title}
          </h1>
          {pdf.description && (
            <p className="text-muted-foreground">{pdf.description}</p>
          )}
        </div>

        <div className="bg-card rounded-lg shadow-sm overflow-hidden">
          <iframe
            src={pdf.pdf_url}
            className="w-full h-[1000px] border-0"
            title={pdf.title}
          />
        </div>
      </div>
    </div>
  );
}
