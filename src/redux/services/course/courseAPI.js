import { createApi } from '@reduxjs/toolkit/query/react'
import { fetchBaseQuery } from '@reduxjs/toolkit/query'
import { publicBaseQuery } from '../baseConfig'

export const courseAPI = createApi({
  reducerPath: 'courseAPI',
  baseQuery: publicBaseQuery,
  tagTypes: ['courses'],
  endpoints: (builder) => ({
    getCourse: builder.query({
      query: () => '/course/courses/?is_active=true',
      providesTags: ['courses'],
    }),
  }),
})
export const { useGetCourseQuery } = courseAPI


