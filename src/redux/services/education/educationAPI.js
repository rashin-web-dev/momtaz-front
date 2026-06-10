import { createApi } from '@reduxjs/toolkit/query/react'
import { fetchBaseQuery } from '@reduxjs/toolkit/query'
import { publicBaseQuery } from '../baseConfig'

export const educationAPI = createApi({
  reducerPath: 'educationAPI',
  baseQuery: publicBaseQuery,
  tagTypes: ['branch'],
  endpoints: (builder) => ({
    getBranch: builder.query({
      query: () => '/education/branch/',
      providesTags: ['branch'],
    }),
  }),
})
export const { useGetBranchQuery } = educationAPI


