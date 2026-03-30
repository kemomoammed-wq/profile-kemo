
-- Allow delete for reviews (will be protected by admin password in edge function)
CREATE POLICY "Allow delete via service role"
  ON public.reviews FOR DELETE
  USING (true);
