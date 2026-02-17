import { baseApi } from "./baseApi";

// /* eslint-disable @typescript-eslint/no-explicit-any */

const CategoryApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    //login user
    getAllCategorys: build.query({
      query: (params) => ({
        url: `/category`,
        method: "GET",
        params,
      }),
      providesTags: ["categories"],
    }),
  }),
});

export const { useGetAllCategorysQuery } = CategoryApi;
export default CategoryApi;
