import { createApi } from '@reduxjs/toolkit/query/react';
import { fetchBaseQuery } from '@reduxjs/toolkit/query'

export const educationAPI = createApi({ 
    reducerPath: 'educationAPI',
    baseQuery: fetchBaseQuery({baseUrl:'https://momtaz.onrender.com'}),
    tagTypes: ['branch'],
    endpoints: (builder) => ({
        getBranch: builder.query({
            query: ()=>'/education/branch/',
            providesTags: 'branch',
        }),
    
    })
})
// useAddListMutation, useDeleteListMutation
export const {useGetBranchQuery,} = educationAPI;

