import { useCreateProductReviewsMutation } from "@/redux/api/reviewsApi";
import { Star, X } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

type ReviewFormValues = {
  name: string;
  email: string;
  title: string;
  review: string;
};

interface ReviewFormProps {
  setShowReviewForm: (show: boolean) => void;
  productId: string;
}

export default function ReviewForm({
  setShowReviewForm,
  productId,
}: ReviewFormProps) {
  const [selectedRating, setSelectedRating] = useState(5);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ReviewFormValues>();

  const [createProductReviews, { isLoading }] =
    useCreateProductReviewsMutation();
  // Submit handler
  const onSubmit = async (data: ReviewFormValues) => {
    const reviewData = {
      productId: productId,
      rating: selectedRating,
      title: data.title,
      comment: data.review,
      userEmail: data.email,
      userName: data.name,
    };

    const res = await createProductReviews(reviewData).unwrap();
    if (res?.success) {
      toast.success("Review submitted successfully!");
      reset();
      setShowReviewForm(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4">
      <div
        className="bg-white w-full max-w-2xl rounded-xl shadow-lg relative max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={() => setShowReviewForm(false)}
          className="absolute right-4 top-4 text-gray-500 hover:text-gray-800"
        >
          <X size={22} />
        </button>

        <form onSubmit={handleSubmit(onSubmit)} className="p-6">
          <h3 className="text-xl font-bold mb-6">Write Your Review</h3>

          <div className="space-y-5">
            {/* Rating */}
            <div>
              <label className="block text-sm font-medium mb-2">Rating</label>

              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    type="button"
                    key={star}
                    onClick={() => setSelectedRating(star)}
                  >
                    <Star
                      size={30}
                      className={`transition-colors ${
                        star <= selectedRating
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-300 hover:text-yellow-400"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Name + Email */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <input
                  {...register("name", { required: "Name is required" })}
                  placeholder="Your Name"
                  className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:ring-2 focus:ring-[#fdc700] outline-none"
                />
                {errors.name && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div>
                <input
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "Invalid email address",
                    },
                  })}
                  placeholder="Your Email"
                  className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:ring-2 focus:ring-[#fdc700] outline-none"
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.email.message}
                  </p>
                )}
              </div>
            </div>

            {/* Title */}
            <div>
              <input
                {...register("title", {
                  required: "Review title is required",
                })}
                placeholder="Review Title"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#fdc700] outline-none"
              />
              {errors.title && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.title.message}
                </p>
              )}
            </div>

            {/* Review */}
            <div>
              <textarea
                rows={4}
                {...register("review", {
                  required: "Review message is required",
                  minLength: {
                    value: 10,
                    message: "Review must be at least 10 characters",
                  },
                })}
                placeholder="Write your review..."
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#fdc700] outline-none"
              />
              {errors.review && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.review.message}
                </p>
              )}
            </div>

            {/* Buttons */}
            <div className="flex gap-3 pt-2">
              <button
                type="submit"
                className="bg-[#fdc700] hover:bg-[#e6b800] px-6 py-2 rounded-lg font-medium"
              >
                {isLoading ? "Submitting..." : "Submit Review"}
              </button>

              <button
                type="button"
                onClick={() => setShowReviewForm(false)}
                className="bg-gray-300 hover:bg-gray-400 px-6 py-2 rounded-lg font-medium"
              >
                Cancel
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
