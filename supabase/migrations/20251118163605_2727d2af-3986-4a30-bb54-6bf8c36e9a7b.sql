-- Create listening history table
CREATE TABLE public.listening_history (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  audio_content_id UUID NOT NULL REFERENCES public.audio_content(id) ON DELETE CASCADE,
  played_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create index for faster queries
CREATE INDEX idx_listening_history_user_id ON public.listening_history(user_id);
CREATE INDEX idx_listening_history_played_at ON public.listening_history(played_at DESC);

-- Enable Row Level Security
ALTER TABLE public.listening_history ENABLE ROW LEVEL SECURITY;

-- Users can view their own listening history
CREATE POLICY "Users can view their own listening history"
ON public.listening_history
FOR SELECT
USING (auth.uid() = user_id);

-- Users can create their own listening history
CREATE POLICY "Users can create their own listening history"
ON public.listening_history
FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- Users can delete their own listening history
CREATE POLICY "Users can delete their own listening history"
ON public.listening_history
FOR DELETE
USING (auth.uid() = user_id);