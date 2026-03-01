import { useState } from 'react';
import { Review } from '@/types';
import { Star, ThumbsUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/contexts/AuthContext';
import { api } from '@/services/api';
import { toast } from 'sonner';

interface ReviewSectionProps {
  productId: string;
  reviews: Review[];
}

const ReviewSection = ({ productId, reviews: initialReviews }: ReviewSectionProps) => {
  const { user, isAuthenticated } = useAuth();
  const [reviews, setReviews] = useState(initialReviews);
  const [showForm, setShowForm] = useState(false);
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !comment) return;
    setSubmitting(true);
    try {
      const review = await api.addReview(productId, {
        userId: user?.id || 'anon',
        userName: user?.name || 'Anonymous',
        rating,
        title,
        comment,
      });
      setReviews(prev => [review, ...prev]);
      setShowForm(false);
      setTitle('');
      setComment('');
      setRating(5);
      toast.success('Review submitted!');
    } catch {
      toast.error('Failed to submit review');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-display text-xl font-bold">Customer Reviews ({reviews.length})</h3>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowForm(!showForm)}
          disabled={!isAuthenticated}
        >
          {isAuthenticated ? 'Write a Review' : 'Sign in to Review'}
        </Button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="mb-6 rounded-lg border border-border bg-muted/50 p-4">
          <div className="mb-3">
            <label className="mb-1 block text-xs font-semibold uppercase text-muted-foreground">Rating</label>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map(s => (
                <button key={s} type="button" onClick={() => setRating(s)}>
                  <Star className={`h-6 w-6 transition-colors ${s <= rating ? 'fill-star text-star' : 'text-muted'}`} />
                </button>
              ))}
            </div>
          </div>
          <Input placeholder="Review title" value={title} onChange={e => setTitle(e.target.value)} className="mb-3" />
          <Textarea placeholder="Write your review..." value={comment} onChange={e => setComment(e.target.value)} className="mb-3" rows={3} />
          <div className="flex gap-2">
            <Button type="submit" size="sm" disabled={submitting}>{submitting ? 'Submitting...' : 'Submit'}</Button>
            <Button type="button" variant="outline" size="sm" onClick={() => setShowForm(false)}>Cancel</Button>
          </div>
        </form>
      )}

      <div className="space-y-4">
        {reviews.length === 0 ? (
          <p className="text-sm text-muted-foreground">No reviews yet. Be the first to review!</p>
        ) : (
          reviews.map(review => (
            <div key={review.id} className="border-b border-border pb-4 last:border-0">
              <div className="mb-1 flex items-center gap-2">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map(s => (
                    <Star key={s} className={`h-3.5 w-3.5 ${s <= review.rating ? 'fill-star text-star' : 'text-muted'}`} />
                  ))}
                </div>
                <span className="text-sm font-semibold">{review.title}</span>
              </div>
              <p className="mb-1 text-xs text-muted-foreground">
                By {review.userName} on {review.date}
              </p>
              <p className="text-sm text-foreground">{review.comment}</p>
              <button className="mt-2 flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">
                <ThumbsUp className="h-3 w-3" /> Helpful ({review.helpful})
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ReviewSection;
