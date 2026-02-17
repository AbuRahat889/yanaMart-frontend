import { baseApi } from "./baseApi";
import CategoryApi from "./categoryApi";

// /* eslint-disable @typescript-eslint/no-explicit-any */

const ReviewsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    //login user
    getProductReviews: build.query({
      query: (id) => ({
        url: `/products/${id}/reviews`,
        method: "GET",
      }),
      providesTags: ["products", "reviews"],
    }),
  }),
});

export const { useGetProductReviewsQuery } = ReviewsApi;
export default ReviewsApi;
