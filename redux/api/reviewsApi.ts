import { baseApi } from "./baseApi";
import CategoryApi from "./categoryApi";

// /* eslint-disable @typescript-eslint/no-explicit-any */

const ReviewsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    //get all categories
    getProductReviews: build.query({
      query: (id) => ({
        url: `/products/${id}/reviews`,
        method: "GET",
      }),
      providesTags: ["products", "reviews"],
    }),
    //login user
    createProductReviews: build.mutation({
      query: (data) => ({
        url: `/products/${data.productId}/reviews`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["products", "reviews"],
    }),
  }),
});

export const { useGetProductReviewsQuery, useCreateProductReviewsMutation } =
  ReviewsApi;
export default ReviewsApi;
