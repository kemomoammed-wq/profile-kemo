
-- Drop the overly permissive DELETE policy
DROP POLICY "Allow delete via service role" ON public.reviews;
