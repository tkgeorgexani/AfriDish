import { useState } from 'react';
import { Star, ThumbsUp, ThumbsDown } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

const ReviewsSection = ({ restaurantId }) => {
  const [newReview, setNewReview] = useState({
    rating: '',
    comment: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Mock reviews data
  const [reviews, setReviews] = useState([
    {
      id: 1,
      userName: "Sarah Johnson",
      rating: 5,
      date: "2024-01-15",
      comment: "Absolutely amazing! The sushi was fresh and the service was impeccable. Definitely coming back!",
      helpful: 12,
      notHelpful: 1,
      verified: true
    },
    {
      id: 2,
      userName: "Mike Chen",
      rating: 4,
      date: "2024-01-10",
      comment: "Great food and atmosphere. The only downside was the wait time, but it was worth it.",
      helpful: 8,
      notHelpful: 0,
      verified: true
    },
    {
      id: 3,
      userName: "Emily Rodriguez",
      rating: 5,
      date: "2024-01-08",
      comment: "Perfect for a date night! The ambiance is romantic and the food is outstanding. Highly recommend the dragon roll.",
      helpful: 15,
      notHelpful: 2,
      verified: false
    }
  ]);

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    if (!newReview.rating || !newReview.comment.trim()) {
      toast.error('Please provide both a rating and comment');
      setIsSubmitting(false);
      return;
    }

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const review = {
        id: Date.now(),
        userName: "You", // In real app, this would come from user auth
        rating: parseInt(newReview.rating),
        date: new Date().toISOString().split('T')[0],
        comment: newReview.comment,
        helpful: 0,
        notHelpful: 0,
        verified: true
      };
      
      setReviews([review, ...reviews]);
      setNewReview({ rating: '', comment: '' });
      toast.success('Review submitted successfully!');
      
    } catch (error) {
      toast.error('Failed to submit review. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStars = (rating, interactive = false, onRatingChange = null) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`h-5 w-5 ${
              star <= rating
                ? 'text-yellow-500 fill-yellow-500'
                : 'text-gray-300'
            } ${interactive ? 'cursor-pointer hover:text-yellow-400' : ''}`}
            onClick={interactive ? () => onRatingChange(star) : undefined}
          />
        ))}
      </div>
    );
  };

  const calculateRatingDistribution = () => {
    const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    reviews.forEach(review => {
      distribution[review.rating]++;
    });
    return distribution;
  };

  const averageRating = reviews.length > 0 
    ? (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1)
    : 0;

  const ratingDistribution = calculateRatingDistribution();

  return (
    <div className="space-y-6">
      {/* Rating Overview */}
      <Card className="glass-container">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-cartaai-white mb-2">{averageRating}</div>
              {renderStars(Math.round(averageRating))}
              <p className="text-gray-600 mt-2">{reviews.length} reviews</p>
            </div>
            
            <div className="space-y-2">
              {[5, 4, 3, 2, 1].map(rating => (
                <div key={rating} className="flex items-center gap-3">
                  <span className="text-sm text-cartaai-white w-8">{rating}★</span>
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-yellow-500 h-2 rounded-full" 
                      style={{ 
                        width: `${reviews.length > 0 ? (ratingDistribution[rating] / reviews.length) * 100 : 0}%` 
                      }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-600 w-8">{ratingDistribution[rating]}</span>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Write a Review */}
      <Card className="glass-container">
        <CardHeader>
          <CardTitle className="text-cartaai-white">Write a Review</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmitReview} className="space-y-4">
            <div>
              <Label className="text-cartaai-white mb-2 block">Your Rating</Label>
              {renderStars(parseInt(newReview.rating) || 0, true, (rating) => 
                setNewReview(prev => ({ ...prev, rating: rating.toString() }))
              )}
            </div>
            
            <div>
              <Label className="text-cartaai-white">Your Review</Label>
              <Textarea
                value={newReview.comment}
                onChange={(e) => setNewReview(prev => ({ ...prev, comment: e.target.value }))}
                className="glass-input mt-2"
                placeholder="Share your experience..."
                rows={4}
              />
            </div>
            
            <Button 
              type="submit" 
              className="bg-cartaai-red hover:bg-cartaai-red/90"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Submitting...' : 'Submit Review'}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Reviews List */}
      <div className="space-y-4">
        {reviews.map(review => (
          <Card key={review.id} className="glass-container">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-cartaai-white">{review.userName}</span>
                    {review.verified && (
                      <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                        Verified
                      </span>
                    )}
                  </div>
                  {renderStars(review.rating)}
                </div>
                <span className="text-sm text-gray-500">
                  {new Date(review.date).toLocaleDateString()}
                </span>
              </div>
              
              <p className="text-gray-700 mb-4">{review.comment}</p>
              
              <div className="flex items-center gap-4 text-sm">
                <button className="flex items-center gap-1 text-gray-500 hover:text-gray-700">
                  <ThumbsUp className="h-4 w-4" />
                  Helpful ({review.helpful})
                </button>
                <button className="flex items-center gap-1 text-gray-500 hover:text-gray-700">
                  <ThumbsDown className="h-4 w-4" />
                  Not helpful ({review.notHelpful})
                </button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default ReviewsSection;