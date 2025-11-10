import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

interface Book {
  id: string;
  title: string;
  author: string;
  content_url: string;
}

export default function BookReader() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) fetchBook();
  }, [id]);

  const fetchBook = async () => {
    try {
      const { data, error } = await supabase
        .from("books")
        .select("*")
        .eq("id", id)
        .single();

      if (error) throw error;
      setBook(data);
    } catch (error) {
      console.error("Error fetching book:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Loading book...</p>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Book not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto p-6">
        <Button
          variant="ghost"
          onClick={() => navigate("/books")}
          className="mb-6"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Books
        </Button>

        <div className="mb-6">
          <h1 className="text-4xl font-bold text-foreground mb-2">
            {book.title}
          </h1>
          <p className="text-xl text-muted-foreground">by {book.author}</p>
        </div>

        <div className="bg-card rounded-lg p-8 shadow-sm">
          <iframe
            src={book.content_url}
            className="w-full h-[800px] border-0"
            title={book.title}
          />
        </div>
      </div>
    </div>
  );
}
