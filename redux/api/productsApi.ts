import { baseApi } from "./baseApi";

// /* eslint-disable @typescript-eslint/no-explicit-any */

const ProductApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    //login user
    getAllProduct: build.query({
      query: ({ page, limit }) => ({
        url: `/products`,
        method: "GET",
        params: { page, limit },
      }),
      providesTags: ["products"],
    }),
  }),
});

export const { useGetAllProductQuery } = ProductApi;
export default ProductApi;
