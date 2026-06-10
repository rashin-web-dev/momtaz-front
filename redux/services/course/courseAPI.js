import { createApi } from '@reduxjs/toolkit/query/react';
import { fetchBaseQuery } from '@reduxjs/toolkit/query'

export const courseAPI = createApi({ 
    reducerPath: 'courseAPI',
    baseQuery: fetchBaseQuery({baseUrl:'https://momtaz.onrender.com'}),
    tagTypes: ['courses'],
    endpoints: (builder) => ({
        getCourse: builder.query({
            query: ()=>'/course/courses/?is_active=true',
            providesTags: 'courses',
        }),
        // getRate: builder.query({
        //     query: ()=>'/coursesAPI/courses/',
        //     providesTags: 'courses',
        // }),

        // addRate: builder.mutation({
        //     query: (newRate) => ({
        //         url: '/coursesAPI/courses/',
        //         method: 'POST',
        //         headers: {
        //             'Accept': 'application/json',
        //             "Content-Type": "application/x-www-form-urlencoded",
        //         },
        //         body: newRate
        //     }),
        //     invalidatesTag: ['Rates'],
        // }),
        // addLike: builder.mutation({
        //     query: (newLike) => ({
        //         url: '/coursesAPI/course-like/',
        //         method: 'POST',
        //         headers: {
        //             'Accept': 'application/json',
        //             "Content-Type": "application/x-www-form-urlencoded",
        //         },
        //         body: newLike
        //     }),
        //     invalidatesTag: ['Likes'],
        // }),

        // deletecourseLike: builder.mutation({
        //     query: (courseLikeId) =>({
        //         url: `/coursesAPI/delete-courseLike/${courseLikeId}`, 
        //         method: 'DELETE'
        //     }),
        //     invalidatesTag: ['Likes']           
        // })
    })
})
// useAddListMutation, useDeleteListMutation
export const {useGetCourseQuery,} = courseAPI;

