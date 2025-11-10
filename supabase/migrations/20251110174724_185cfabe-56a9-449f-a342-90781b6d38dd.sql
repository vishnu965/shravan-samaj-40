-- Create photos table
CREATE TABLE public.photos (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  image_url TEXT NOT NULL,
  is_premium BOOLEAN DEFAULT false,
  category TEXT,
  created_by UUID,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS for photos
ALTER TABLE public.photos ENABLE ROW LEVEL SECURITY;

-- RLS policies for photos
CREATE POLICY "Photos are viewable by everyone" 
ON public.photos FOR SELECT USING (true);

CREATE POLICY "Authenticated users can create photos" 
ON public.photos FOR INSERT 
WITH CHECK (auth.uid() = created_by);

CREATE POLICY "Users can update their own photos" 
ON public.photos FOR UPDATE 
USING (auth.uid() = created_by);

CREATE POLICY "Users can delete their own photos" 
ON public.photos FOR DELETE 
USING (auth.uid() = created_by);

-- Create videos table
CREATE TABLE public.videos (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  video_url TEXT NOT NULL,
  thumbnail_url TEXT,
  duration TEXT,
  is_premium BOOLEAN DEFAULT false,
  category TEXT,
  created_by UUID,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS for videos
ALTER TABLE public.videos ENABLE ROW LEVEL SECURITY;

-- RLS policies for videos
CREATE POLICY "Videos are viewable by everyone" 
ON public.videos FOR SELECT USING (true);

CREATE POLICY "Authenticated users can create videos" 
ON public.videos FOR INSERT 
WITH CHECK (auth.uid() = created_by);

CREATE POLICY "Users can update their own videos" 
ON public.videos FOR UPDATE 
USING (auth.uid() = created_by);

CREATE POLICY "Users can delete their own videos" 
ON public.videos FOR DELETE 
USING (auth.uid() = created_by);

-- Create pdfs table
CREATE TABLE public.pdfs (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  pdf_url TEXT NOT NULL,
  thumbnail_url TEXT,
  is_premium BOOLEAN DEFAULT false,
  category TEXT,
  created_by UUID,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS for pdfs
ALTER TABLE public.pdfs ENABLE ROW LEVEL SECURITY;

-- RLS policies for pdfs
CREATE POLICY "PDFs are viewable by everyone" 
ON public.pdfs FOR SELECT USING (true);

CREATE POLICY "Authenticated users can create pdfs" 
ON public.pdfs FOR INSERT 
WITH CHECK (auth.uid() = created_by);

CREATE POLICY "Users can update their own pdfs" 
ON public.pdfs FOR UPDATE 
USING (auth.uid() = created_by);

CREATE POLICY "Users can delete their own pdfs" 
ON public.pdfs FOR DELETE 
USING (auth.uid() = created_by);

-- Create books table
CREATE TABLE public.books (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  author TEXT NOT NULL,
  description TEXT,
  cover_url TEXT,
  content_url TEXT NOT NULL,
  is_premium BOOLEAN DEFAULT false,
  category TEXT,
  created_by UUID,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS for books
ALTER TABLE public.books ENABLE ROW LEVEL SECURITY;

-- RLS policies for books
CREATE POLICY "Books are viewable by everyone" 
ON public.books FOR SELECT USING (true);

CREATE POLICY "Authenticated users can create books" 
ON public.books FOR INSERT 
WITH CHECK (auth.uid() = created_by);

CREATE POLICY "Users can update their own books" 
ON public.books FOR UPDATE 
USING (auth.uid() = created_by);

CREATE POLICY "Users can delete their own books" 
ON public.books FOR DELETE 
USING (auth.uid() = created_by);

-- Create items table (for purchase)
CREATE TABLE public.items (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  price NUMERIC NOT NULL,
  image_url TEXT,
  stock_quantity INTEGER DEFAULT 0,
  category TEXT,
  created_by UUID,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS for items
ALTER TABLE public.items ENABLE ROW LEVEL SECURITY;

-- RLS policies for items
CREATE POLICY "Items are viewable by everyone" 
ON public.items FOR SELECT USING (true);

CREATE POLICY "Authenticated users can create items" 
ON public.items FOR INSERT 
WITH CHECK (auth.uid() = created_by);

CREATE POLICY "Users can update their own items" 
ON public.items FOR UPDATE 
USING (auth.uid() = created_by);

CREATE POLICY "Users can delete their own items" 
ON public.items FOR DELETE 
USING (auth.uid() = created_by);

-- Add triggers for updated_at
CREATE TRIGGER update_photos_updated_at
BEFORE UPDATE ON public.photos
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_videos_updated_at
BEFORE UPDATE ON public.videos
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_pdfs_updated_at
BEFORE UPDATE ON public.pdfs
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_books_updated_at
BEFORE UPDATE ON public.books
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_items_updated_at
BEFORE UPDATE ON public.items
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();