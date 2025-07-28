-- Create profiles table for user information
CREATE TABLE public.profiles (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL UNIQUE REFERENCES auth.users ON DELETE CASCADE,
  display_name TEXT,
  avatar_url TEXT,
  bio TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create audio_content table for storing audio content
CREATE TABLE public.audio_content (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  author TEXT NOT NULL,
  description TEXT,
  duration TEXT NOT NULL,
  rating DECIMAL(2,1) DEFAULT 0,
  is_premium BOOLEAN DEFAULT false,
  category TEXT NOT NULL,
  audio_url TEXT,
  image_url TEXT,
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create notifications table
CREATE TABLE public.notifications (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  is_read BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audio_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

-- Create policies for profiles
CREATE POLICY "Profiles are viewable by everyone" 
ON public.profiles 
FOR SELECT 
USING (true);

CREATE POLICY "Users can update their own profile" 
ON public.profiles 
FOR UPDATE 
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own profile" 
ON public.profiles 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

-- Create policies for audio_content
CREATE POLICY "Audio content is viewable by everyone" 
ON public.audio_content 
FOR SELECT 
USING (true);

CREATE POLICY "Authenticated users can create audio content" 
ON public.audio_content 
FOR INSERT 
WITH CHECK (auth.uid() = created_by);

CREATE POLICY "Users can update their own audio content" 
ON public.audio_content 
FOR UPDATE 
USING (auth.uid() = created_by);

CREATE POLICY "Users can delete their own audio content" 
ON public.audio_content 
FOR DELETE 
USING (auth.uid() = created_by);

-- Create policies for notifications
CREATE POLICY "Users can view their own notifications" 
ON public.notifications 
FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own notifications" 
ON public.notifications 
FOR UPDATE 
USING (auth.uid() = user_id);

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers for automatic timestamp updates
CREATE TRIGGER update_profiles_updated_at
BEFORE UPDATE ON public.profiles
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_audio_content_updated_at
BEFORE UPDATE ON public.audio_content
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Create function to handle new user registration
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = ''
AS $$
BEGIN
  INSERT INTO public.profiles (user_id, display_name)
  VALUES (new.id, new.raw_user_meta_data ->> 'display_name');
  RETURN new;
END;
$$;

-- Create trigger for new user registration
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Insert sample audio content
INSERT INTO public.audio_content (title, author, description, duration, rating, is_premium, category, image_url) VALUES
('Rich Dad Poor Dad Summary', 'Robert Kiyosaki', 'Key insights from the bestselling financial literacy book', '2h 30m', 4.8, false, 'Business'),
('Mahabharata Katha', 'Devdutt Pattanaik', 'Epic tales from the greatest Indian scripture', '8h 45m', 4.9, true, 'Spirituality'),
('UPSC History Marathon', 'Dr. Rajesh Sharma', 'Complete Indian history for civil services preparation', '12h 15m', 4.7, true, 'Education'),
('Motivational Stories', 'Sandeep Maheshwari', 'Inspiring stories to transform your mindset', '1h 20m', 4.6, false, 'Motivation'),
('Business Strategy Masterclass', 'Radhakrishnan Pillai', 'Learn business strategies from ancient wisdom', '3h 45m', 4.8, true, 'Business'),
('Premchand Ki Kahaniyan', 'Munshi Premchand', 'Timeless Hindi stories by the master storyteller', '4h 30m', 4.9, false, 'Fiction'),
('Shantaram', 'Gregory David Roberts', 'An epic adventure set in the streets of Bombay', '16h 20m', 4.7, true, 'Fiction'),
('Devdas', 'Sarat Chandra Chattopadhyay', 'The classic tale of love and tragedy', '6h 15m', 4.5, false, 'Fiction'),
('SSC Mathematics Complete', 'Rakesh Yadav', 'Complete math preparation for SSC exams', '25h 30m', 4.8, true, 'Education'),
('English Grammar Mastery', 'Wren & Martin', 'Master English grammar for competitive exams', '8h 45m', 4.6, false, 'Education');