import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/context/AuthContext";
import { useAppContext } from "@/context/AppContext";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Star, Trash2, MessageSquareHeart } from "lucide-react";
import { toast } from "sonner";

interface Review {
  id: string;
  reviewer_name: string;
  rating: number;
  comment: string | null;
  created_at: string;
}

interface OwnReview {
  id: string;
  user_id: string;
  rating: number;
  comment: string | null;
}

const Stars = ({ rating, className = "" }: { rating: number; className?: string }) => (
  <div className={`flex gap-0.5 ${className}`} aria-label={`${rating} out of 5 stars`}>
    {[1, 2, 3, 4, 5].map((n) => (
      <Star
        key={n}
        className={`h-4 w-4 ${n <= rating ? "fill-amber-400 text-amber-400" : "text-muted-foreground/40"}`}
      />
    ))}
  </div>
);

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-NG", { day: "numeric", month: "short", year: "numeric" });

const ReviewsSection = () => {
  const { user: authUser } = useAuth();
  const { user: profile } = useAppContext();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [myReview, setMyReview] = useState<OwnReview | null>(null);
  const [loading, setLoading] = useState(true);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const loadReviews = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("public_app_reviews")
      .select("id, reviewer_name, rating, comment, created_at")
      .order("created_at", { ascending: false });

    if (error) {
      toast.error("We couldn't load the reviews. Please try again.");
      console.error("Error loading reviews:", error);
    } else if (data) {
      setReviews(data.flatMap((review) => {
        if (
          review.id === null ||
          review.reviewer_name === null ||
          review.rating === null ||
          review.created_at === null
        ) {
          return [];
        }

        return [{
          id: review.id,
          reviewer_name: review.reviewer_name,
          rating: review.rating,
          comment: review.comment,
          created_at: review.created_at,
        }];
      }));
    }

    if (authUser) {
      const { data: ownReview, error: ownReviewError } = await supabase
        .from("app_reviews")
        .select("id, user_id, rating, comment")
        .eq("user_id", authUser.id)
        .limit(1)
        .maybeSingle();

      if (ownReviewError) {
        console.error("Error loading your review:", ownReviewError);
        setMyReview(null);
      } else {
        setMyReview(ownReview);
      }
    } else {
      setMyReview(null);
    }
    setLoading(false);
  }, [authUser]);

  useEffect(() => {
    loadReviews();
  }, [loadReviews]);

  // Prefill the form if the signed-in user already left a review
  useEffect(() => {
    if (!authUser) {
      setRating(0);
      setComment("");
      setEditingId(null);
      return;
    }
    if (myReview?.user_id === authUser.id) {
      setEditingId(myReview.id);
      setRating(myReview.rating);
      setComment(myReview.comment || "");
    } else {
      setEditingId(null);
      setRating(0);
      setComment("");
    }
  }, [authUser, myReview]);

  const handleSubmit = async () => {
    if (!authUser) return;
    if (rating === 0) {
      toast.error("Please tap a star to choose your rating first.");
      return;
    }
    if (comment.trim().length < 4) {
      toast.error("Please write a short comment about your experience.");
      return;
    }

    setSaving(true);
    const payload = {
      rating,
      comment: comment.trim(),
    };

    const { error } = editingId
      ? await supabase.from("app_reviews").update(payload).eq("id", editingId)
      : await supabase.from("app_reviews").insert({
          ...payload,
          user_id: authUser.id,
          reviewer_name: profile?.fullName || authUser.user_metadata?.full_name || "SkillProof User",
        });

    setSaving(false);
    if (error) {
      console.error("Error saving review:", error);
      toast.error("Your review could not be saved. Please try again.");
      return;
    }
    toast.success(editingId ? "Your review has been updated. Thank you!" : "Thank you for your review! 🎉");
    setComment(comment.trim());
    loadReviews();
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from("app_reviews").delete().eq("id", id);
    if (error) {
      toast.error("We couldn't delete your review. Please try again.");
      return;
    }
    toast.success("Your review has been deleted.");
    setRating(0);
    setComment("");
    setEditingId(null);
    loadReviews();
  };

  const average = reviews.length
    ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
    : 0;
  const starCount = (n: number) => reviews.filter((r) => r.rating === n).length;
  const currentUserReview = authUser && myReview?.user_id === authUser.id ? myReview : null;

  return (
    <section className="px-4 py-16 bg-card">
      <div className="container max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/50 px-4 py-1.5 text-xs font-medium text-muted-foreground mb-4">
            <MessageSquareHeart className="h-3.5 w-3.5 text-primary" />
            Reviews &amp; Ratings
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
            What Our Users Say
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            See how SkillProof is helping students and graduates move forward in their career — and share your own experience.
          </p>
        </div>

        {/* Rating summary */}
        <Card className="p-6 mb-8 bg-background shadow-sm">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="text-center sm:min-w-[160px]">
              <div className="text-5xl font-extrabold text-primary">
                {reviews.length ? average.toFixed(1) : "—"}
              </div>
              <Stars rating={Math.round(average)} className="justify-center mt-1" />
              <p className="text-xs text-muted-foreground mt-1">
                {reviews.length ? `${reviews.length} review${reviews.length === 1 ? "" : "s"}` : "No reviews yet"}
              </p>
            </div>
            <div className="flex-1 w-full space-y-1.5">
              {[5, 4, 3, 2, 1].map((n) => (
                <div key={n} className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="w-3 text-right">{n}</span>
                  <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                  <div className="flex-1 h-2 rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full rounded-full bg-primary transition-all duration-700"
                      style={{ width: reviews.length ? `${(starCount(n) / reviews.length) * 100}%` : "0%" }}
                    />
                  </div>
                  <span className="w-5 text-right">{starCount(n)}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Review form */}
        <Card className="p-6 mb-8 bg-background shadow-sm">
          <h3 className="text-lg font-bold mb-1">
            {editingId ? "Update Your Review" : "Share Your Experience"}
          </h3>
          <p className="text-sm text-muted-foreground mb-4">
            {authUser
              ? currentUserReview
                ? "You can edit or delete your review any time."
                : "How has SkillProof helped you? Your feedback helps other students decide."
              : "Log in to leave your own review and help others decide."}
          </p>

          {authUser ? (
            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium mb-2">Your rating</p>
                <div className="flex gap-1.5">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      aria-label={`Rate ${n} star${n === 1 ? "" : "s"}`}
                      onClick={() => setRating(n)}
                      className="p-1 rounded transition-transform duration-200 ease-out hover:scale-105 focus-visible:outline focus-visible:outline-primary"
                    >
                      <Star
                        className={`h-8 w-8 transition-colors ${
                          n <= rating ? "fill-amber-400 text-amber-400" : "text-muted-foreground/40"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm font-medium mb-2">Your comment</p>
                <Textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="e.g. The AI quiz showed me exactly what I need to learn, and the CV builder saved me hours..."
                  rows={4}
                  maxLength={600}
                />
                <p className="text-xs text-muted-foreground mt-1 text-right">{comment.length}/600</p>
              </div>
              <div className="flex gap-2">
                <Button onClick={handleSubmit} disabled={saving}>
                  {saving ? "Saving..." : editingId ? "Update Review" : "Post Review"}
                </Button>
                {editingId && (
                  <Button variant="outline" onClick={() => handleDelete(editingId)} disabled={saving}>
                    <Trash2 className="h-4 w-4 mr-1" /> Delete
                  </Button>
                )}
              </div>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <Link to="/login">
                <Button>Log In to Review</Button>
              </Link>
              <p className="text-sm text-muted-foreground">
                Don't have an account?{" "}
                <Link to="/signup" className="text-primary font-medium underline underline-offset-2">
                  Sign up free
                </Link>
              </p>
            </div>
          )}
        </Card>

        {/* Review list */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold">All Reviews</h3>
          {loading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-24 rounded-xl border border-border bg-muted/30 animate-pulse" />
              ))}
            </div>
          ) : reviews.length === 0 ? (
            <div className="text-center py-10 rounded-xl border border-dashed border-border bg-muted/20">
              <Star className="h-8 w-8 mx-auto text-muted-foreground/50 mb-2" />
              <p className="font-medium">No reviews yet</p>
              <p className="text-sm text-muted-foreground">Be the first to share your SkillProof experience!</p>
            </div>
          ) : (
            reviews.map((r) => (
              <Card key={r.id} className="p-5 bg-background shadow-sm animate-fade-up">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="h-9 w-9 shrink-0 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center">
                      {r.reviewer_name.charAt(0).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold truncate">{r.reviewer_name}</p>
                      <p className="text-xs text-muted-foreground">{formatDate(r.created_at)}</p>
                    </div>
                  </div>
                  <Stars rating={r.rating} />
                </div>
                {r.comment && (
                  <p className="text-sm text-foreground/90 mt-3 leading-relaxed">{r.comment}</p>
                )}
              </Card>
            ))
          )}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
