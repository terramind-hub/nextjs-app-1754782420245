'use client';

import { useState, useEffect } from 'react';
import { Star } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { reviews } from '@/lib/data';
import { cn } from '@/lib/utils';

interface ReviewListProps {
  productId: string;
}

interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={cn(
            "h-4 w-4",
            star <= rating
              ? "fill-yellow-400 text-yellow-400"
              : "text-gray-300"
          )}
        />
      ))}
    </div>
  );
}

export default function ReviewList({ productId = '' }: ReviewListProps) {
  const [productReviews, setProductReviews] = useState<Review[]>([]);
  const [averageRating, setAverageRating] = useState(0);

  useEffect(() => {
    if (!productId) {
      setProductReviews([]);
      setAverageRating(0);
      return;
    }

    // Filter reviews for the specific product
    const filteredReviews = reviews.filter(review => review.productId === productId);
    setProductReviews(filteredReviews);

    // Calculate average rating
    if (filteredReviews.length > 0) {
      const total = filteredReviews.reduce((sum, review) => sum + review.rating, 0);
      setAverageRating(total / filteredReviews.length);
    } else {
      setAverageRating(0);
    }
  }, [productId]);

  if (!productId) {
    return (
      <Card>
        <CardContent className="p-6">
          <p className="text-gray-500">No product selected</p>
        </CardContent>
      </Card>
    );
  }

  if (productReviews.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Customer Reviews</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-500">No reviews yet. Be the first to review this product!</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Customer Reviews</span>
          <div className="flex items-center gap-2">
            <StarRating rating={Math.round(averageRating)} />
            <span className="text-sm text-gray-600">
              {averageRating.toFixed(1)} ({productReviews.length} review{productReviews.length !== 1 ? 's' : ''})
            </span>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {productReviews.map((review) => (
          <div key={review.id} className="border-b border-gray-200 pb-4 last:border-b-0">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h4 className="font-medium text-gray-900">{review.userName}</h4>
                <div className="flex items-center gap-2 mt-1">
                  <StarRating rating={review.rating} />
                  <span className="text-sm text-gray-500">
                    {new Date(review.date).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>
            <p className="text-gray-700 leading-relaxed">{review.comment}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}