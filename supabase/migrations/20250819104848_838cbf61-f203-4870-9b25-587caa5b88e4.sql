-- Update some audio content to be premium for testing
UPDATE public.audio_content 
SET is_premium = true 
WHERE rating >= 4.5
LIMIT 5;