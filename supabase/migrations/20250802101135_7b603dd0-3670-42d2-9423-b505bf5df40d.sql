-- Create audio_files bucket for uploading audio content
INSERT INTO storage.buckets (id, name, public) 
VALUES ('audio_files', 'audio_files', true)
ON CONFLICT (id) DO NOTHING;

-- Create policies for audio file uploads
CREATE POLICY "Allow public access to audio files" ON storage.objects
FOR SELECT USING (bucket_id = 'audio_files');

CREATE POLICY "Allow authenticated users to upload audio files" ON storage.objects
FOR INSERT WITH CHECK (bucket_id = 'audio_files' AND auth.uid() IS NOT NULL);

CREATE POLICY "Allow users to update their own audio files" ON storage.objects
FOR UPDATE USING (bucket_id = 'audio_files' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Allow users to delete their own audio files" ON storage.objects
FOR DELETE USING (bucket_id = 'audio_files' AND auth.uid()::text = (storage.foldername(name))[1]);