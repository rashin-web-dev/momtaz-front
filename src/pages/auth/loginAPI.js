import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const loginAPI = createApi({
    reducerPath: 'loginAPI',
    baseQuery: fetchBaseQuery({ baseUrl: 'https://api.momtaz-academy.ir' }),
    endpoints: (builder) => ({
        loginUser: builder.mutation({
            query: (newUser) => {
                // Get CSRF Token from cookie
                const csrfToken = document.cookie.replace(/(?:(?:^|.*;\s*)csrftoken\s*=\s*([^;]*).*$)|^.*$/, "$1");
                if (!csrfToken) {
                    console.error('CSRF Token not found in cookie');
                }
                return {
                    url: 'accounts/login/',
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                        'X-CSRFToken': csrfToken,
                    },
                    body: newUser,
                };
            },
            invalidatesTags: ['users'],
        }),
    })
})
export const { useLoginUserMutation } = loginAPI;

