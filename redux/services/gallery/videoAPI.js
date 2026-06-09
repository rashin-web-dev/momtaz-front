import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';


// slugهای لازم در ادمین بیاد  
export const videoAPI = createApi({ 
    reducerPath: 'videoAPI',
    baseQuery: fetchBaseQuery({baseUrl:'https://momtaz.onrender.com/'}),
    tagTypes: ['videos','learn','student','school'],
    endpoints: (builder) => ({
        getVideos: builder.query({
            query: ()=>'gallery/videos/',
            providesTags: ['videos'],
        }),
        getLearnVideos: builder.query({
            query: ()=>'gallery/videos/?is_active=true&media_type__slug=learn',
            providesTags: ['learn'],
        }),

        getStudentVideos: builder.query({
            query: ()=>'gallery/videos/?is_active=true&media_type__slug=student',
            providesTags: ['student'],
        }),

        getSchoolVideos: builder.query({
            query: ()=>'gallery/videos/?is_active=true&media_type__slug=school',
            providesTags: ['school'],
        }),

    })
})
export const { useGetVideosQuery, useGetLearnVideosQuery, useGetSchoolVideosQuery, useGetStudentVideosQuery} = videoAPI;