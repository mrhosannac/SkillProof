DROP POLICY IF EXISTS "Anyone can view reviews" ON public.app_reviews;
DROP POLICY IF EXISTS "Users can view their own review" ON public.app_reviews;
CREATE POLICY "Users can view their own review"
ON public.app_reviews
FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

REVOKE SELECT ON TABLE public.app_reviews FROM PUBLIC, anon;
GRANT SELECT ON TABLE public.app_reviews TO authenticated;

CREATE VIEW public.public_app_reviews WITH (security_barrier = true) AS
SELECT id, reviewer_name, rating, comment, created_at
FROM public.app_reviews;
REVOKE ALL ON TABLE public.public_app_reviews FROM PUBLIC, anon, authenticated;
GRANT SELECT ON TABLE public.public_app_reviews TO anon, authenticated;