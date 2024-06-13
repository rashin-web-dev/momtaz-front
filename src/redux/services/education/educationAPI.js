import { createApi } from '@reduxjs/toolkit/query/react';
import { fetchBaseQuery } from '@reduxjs/toolkit/query'

export const educationAPI = createApi({ 
    reducerPath: 'educationAPI',
    baseQuery: fetchBaseQuery({baseUrl:'https://api.momtaz-academy.ir'}),
    endpoints: (builder) => ({
        getBranch: builder.query({
            query: ()=>'/education/branch/',
            providesTags: 'branch',
        }),
    
    })
})
// useAddListMutation, useDeleteListMutation
export const {useGetBranchQuery,} = educationAPI;

