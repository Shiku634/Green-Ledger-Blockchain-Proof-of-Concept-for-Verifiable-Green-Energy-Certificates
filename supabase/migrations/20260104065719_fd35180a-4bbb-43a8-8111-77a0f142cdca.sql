-- Add latitude, longitude, and photo_url columns to energy_production_details
ALTER TABLE public.energy_production_details
ADD COLUMN latitude NUMERIC,
ADD COLUMN longitude NUMERIC,
ADD COLUMN photo_url TEXT;

-- Create storage bucket for energy installation photos
INSERT INTO storage.buckets (id, name, public) 
VALUES ('energy-photos', 'energy-photos', true);

-- Allow authenticated users to upload their own photos
CREATE POLICY "Users can upload energy photos"
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'energy-photos');

-- Allow public read access to energy photos
CREATE POLICY "Public can view energy photos"
ON storage.objects
FOR SELECT
USING (bucket_id = 'energy-photos');

-- Allow users to update their own photos
CREATE POLICY "Users can update their own photos"
ON storage.objects
FOR UPDATE
TO authenticated
USING (bucket_id = 'energy-photos');

-- Allow users to delete their own photos
CREATE POLICY "Users can delete their own photos"
ON storage.objects
FOR DELETE
TO authenticated
USING (bucket_id = 'energy-photos');