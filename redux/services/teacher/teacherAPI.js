import { createApi } from '@reduxjs/toolkit/query/react';
import { fetchBaseQuery } from '@reduxjs/toolkit/query'

export const teacherAPI = createApi({ 
    reducerPath: 'teacherAPI',
    baseQuery: fetchBaseQuery({baseUrl:'https://momtaz.onrender.com'}),
    tagTypes: ['teachers'],
    endpoints: (builder) => ({
        getTeacher: builder.query({
            query: ()=>'/teacher/teachers/?is_active=true',
            providesTags: 'teachers',
        }),
    })
})
// useAddListMutation, useDeleteListMutation
export const { useGetTeacherQuery} = teacherAPI;

