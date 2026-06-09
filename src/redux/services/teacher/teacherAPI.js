import { createApi } from '@reduxjs/toolkit/query/react'
import { fetchBaseQuery } from '@reduxjs/toolkit/query'
import { publicBaseQuery } from '../baseConfig'

export const teacherAPI = createApi({
  reducerPath: 'teacherAPI',
  baseQuery: publicBaseQuery,
  tagTypes: ['teachers'],
  endpoints: (builder) => ({
    getTeacher: builder.query({
      query: () => '/teacher/teachers/?is_active=true',
      providesTags: ['teachers'],
    }),
  }),
})
export const { useGetTeacherQuery } = teacherAPI


