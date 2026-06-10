import { createApi } from '@reduxjs/toolkit/query/react'
import { fetchBaseQuery } from '@reduxjs/toolkit/query'
import { publicBaseQuery } from '../baseConfig'

export const videoAPI = createApi({
  reducerPath: 'videoAPI',
  baseQuery: publicBaseQuery,
  tagTypes: ['videos', 'learn', 'student', 'school'],
  endpoints: (builder) => ({
    getVideos: builder.query({
      query: () => 'gallery/videos/',
      providesTags: ['videos'],
    }),
    getLearnVideos: builder.query({
      query: () => 'gallery/videos/?is_active=true&media_type__slug=learn',
      providesTags: ['learn'],
    }),
    getStudentVideos: builder.query({
      query: () => 'gallery/videos/?is_active=true&media_type__slug=student',
      providesTags: ['student'],
    }),
    getSchoolVideos: builder.query({
      query: () => 'gallery/videos/?is_active=true&media_type__slug=school',
      providesTags: ['school'],
    }),
  }),
})
export const { useGetVideosQuery, useGetLearnVideosQuery, useGetSchoolVideosQuery, useGetStudentVideosQuery } = videoAPI
