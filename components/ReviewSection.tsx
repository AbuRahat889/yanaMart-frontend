"use client";

import { formatDateTime } from "@/lib/utils";
import { useGetProductReviewsQuery } from "@/redux/api/reviewsApi";
import { Star } from "lucide-react";
import { useState } from "react";
import ReviewForm from "./ReviewForm";

interface Review {
  id: string;
  author: string;
  rating: number;
  title: string;
  content: string;
  date: string;
  helpful: number;
}

interface ReviewSectionProps {
  productId: string;
  averageRating: number;
  totalReviews: number;
}

// const mockReviews: Review[] = [
//   {
//     id: 1,
//     author: "Sarah M.",
//     rating: 5,
//     title: "Excellent product!",
//     content:
//       "Great quality and very fast delivery. Highly recommended for anyone looking for value for money.",
//     date: "2 weeks ago",
//     helpful: 24,
//   },
//   {
//     id: 2,
//     author: "John D.",
//     rating: 4,
//     title: "Good but could be better",
//     content:
//       "Nice product overall. Works as described but packaging could be more secure for shipping.",
//     date: "1 month ago",
//     helpful: 12,
//   },
//   {
//     id: 3,
//     author: "Emma L.",
//     rating: 5,
//     title: "Perfect purchase",
//     content:
//       "Exceeded my expectations! The quality is premium and customer service was outstanding.",
//     date: "1 month ago",
//     helpful: 18,
//   },
// ];

export default function ReviewSection({
  productId,
  averageRating,
  totalReviews,
}: ReviewSectionProps) {
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [selectedRating, setSelectedRating] = useState(5);

  // Fetch reviews for the product
  const { data: reviewsData } = useGetProductReviewsQuery(productId, {
    skip: !productId,
  });
  const starSummary = reviewsData?.data?.starSummary || {};

  const ratingDistribution = Object.entries(starSummary)
    .map(([key, value]) => ({
      stars: Number(key.replace("Star", "")),
      count: value as number,
    }))
    .sort((a, b) => b.stars - a.stars);
  return (
    <div className="bg-white rounded-lg shadow-md p-3 md:p-8">
      <h2 className="text-2xl font-bold mb-8">Customer Reviews</h2>

      <div className="grid md:grid-cols-3 gap-8 mb-12">
        {/* Rating Summary */}
        <div className="md:col-span-1 flex flex-col items-center justify-center border-r-0 md:border-r border-gray-200">
          <div className="text-5xl font-bold text-gray-900 mb-2">
            {averageRating.toFixed(1)}
          </div>
          <div className="flex gap-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={20}
                className={`${
                  i < Math.round(averageRating)
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-gray-300"
                }`}
              />
            ))}
          </div>
          <p className="text-gray-600 text-sm mb-4">
            Based on {totalReviews} reviews
          </p>
          <button
            onClick={() => setShowReviewForm(!showReviewForm)}
            className="bg-[#1e8679] hover:bg-[#cc8822] text-white px-6 py-2 rounded-lg font-medium transition-colors"
          >
            Write a Review
          </button>
        </div>

        {/* Rating Distribution */}
        <div className="md:col-span-2">
          {ratingDistribution.map((item) => {
            const percentage = (item.count / totalReviews) * 100;
            return (
              <div key={item.stars} className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1 w-16">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className={`${
                        i < item.stars
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
                <div className="flex-1 bg-gray-200 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-yellow-400 h-full"
                    style={{ width: `${percentage > 0 ? percentage : 0}%` }}
                  />
                </div>
                <span className="text-gray-600 text-sm w-12 text-right">
                  {String(item?.count)}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Reviews List */}
      <div className="space-y-6">
        {reviewsData?.data?.reviews?.map((review: any) => (
          <div
            key={review.id}
            className="border-t border-gray-200 pt-6 first:border-t-0"
          >
            <div className="flex justify-between items-start mb-3">
              <div className="flex items-center gap-3">
                <div className="bg-[#248075b8] rounded-full h-10 w-10 flex items-center justify-center">
                  <p className="text-lg font-bold text-white">
                    {review.userName?.slice(0, 2).toUpperCase() || "U"}
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">
                    {review.userName}
                  </h4>
                  <p className="text-sm text-gray-600">
                    {formatDateTime(review.createdAt)}
                  </p>
                </div>
              </div>
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={`${
                      i < review.rating
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
            </div>
            <h5 className="font-semibold text-gray-900 mb-2">{review.title}</h5>
            <p className="text-gray-600 mb-4">{review.comment}</p>
          </div>
        ))}
      </div>

      {showReviewForm && (
        <ReviewForm
          setShowReviewForm={setShowReviewForm}
          productId={productId}
        />
      )}
    </div>
  );
}
