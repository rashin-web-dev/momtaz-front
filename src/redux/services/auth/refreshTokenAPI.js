import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const refreshAPI = createApi({
    reducerPath: 'refreshAPI',
    // baseQuery: fetchBaseQuery({ baseUrl: 'https://api.momtaz-academy.ir ' }),
    baseQuery: fetchBaseQuery({ baseUrl: 'https://api.momtaz-academy.ir' }),
    endpoints: (builder) => ({
        refreshUser: builder.mutation({
            query: (authToken) => {
                console.log(authToken); // Log the newUser parameter
                return {
                    url: 'api/token/refresh/',
                    method: 'POST',
                    headers: {
                        'Accept': 'application/json',
                        "Content-Type": "application/x-www-form-urlencoded",
                    },
                    body: authToken
                };
            },
            invalidatesTag: ['authToken'],
        }),

    })
})
export const { useRefreshUserMutation } = refreshAPI;

