import { baseApi } from "./baseApi";

// /* eslint-disable @typescript-eslint/no-explicit-any */

const ProductApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    //get all products
    getAllProduct: build.query({
      query: (params) => ({
        url: `/products`,
        method: "GET",
        params,
      }),
      providesTags: ["products"],
    }),
    //get single product
    getSingleProduct: build.query({
      query: (id) => ({
        url: `/products/${id}`,
        method: "GET",
      }),
      providesTags: ["products"],
    }),
    //get related products
    getRelatedProduct: build.query({
      query: (id) => ({
        url: `/products/${id}/related`,
        method: "GET",
      }),
      providesTags: ["products"],
    }),

    //create order
    createOrder: build.mutation({
      query: (data) => ({
        url: `/orders`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["products"],
    }),
  }),
});

export const {
  useGetAllProductQuery,
  useGetSingleProductQuery,
  useGetRelatedProductQuery,
  useCreateOrderMutation,
} = ProductApi;
export default ProductApi;
