import { baseApi } from "./baseApi";

// /* eslint-disable @typescript-eslint/no-explicit-any */

const ProductApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    //login user
    getAllProduct: build.query({
      query: (params) => ({
        url: `/products`,
        method: "GET",
        params,
      }),
      providesTags: ["products"],
    }),
  }),
});

export const { useGetAllProductQuery } = ProductApi;
export default ProductApi;
