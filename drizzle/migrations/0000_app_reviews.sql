CREATE TABLE public.app_reviews (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  reviewer_name text not null,
  rating integer not null check (rating >= 1 and rating <= 5),
  comment text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

GRANT SELECT ON public.app_reviews TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.app_reviews TO authenticated;
GRANT ALL ON public.app_reviews TO service_role;

ALTER TABLE public.app_reviews ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view reviews"
  ON public.app_reviews FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Users can create their own review"
  ON public.app_reviews FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own review"
  ON public.app_reviews FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own review"
  ON public.app_reviews FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE TRIGGER update_app_reviews_updated_at
  BEFORE UPDATE ON public.app_reviews
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();