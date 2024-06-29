import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const logoutAPI = createApi({
    reducerPath: 'logoutAPI',
    // baseQuery: fetchBaseQuery({baseUrl:'https://api.momtaz-academy.ir'}),
    baseQuery: fetchBaseQuery({baseUrl:'https://api.momtaz-academy.ir'}),
    endpoints: (builder) => ({
        logoutUser: builder.query({
            query: ()=>'accounts/LogoutUserAPI/',
            providesTags: ['logout'],
        }),


    })
})
export const { useLogoutUserQuery } = logoutAPI;

