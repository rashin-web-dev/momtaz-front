import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const loginAPI = createApi({
    reducerPath: 'loginAPI',
    baseQuery: fetchBaseQuery({ baseUrl: 'https://momtaz.onrender.com' }),
    endpoints: (builder) => ({
        loginUser: builder.mutation({
            query: (newUser) => {
                const csrfToken = typeof document !== 'undefined' ? document.cookie.replace(/(?:(?:^|.*;\s*)csrftoken\s*=\s*([^;]*).*$)|^.*$/, "$1") : '';
                if (!csrfToken) {
                    console.error('CSRF Token not found');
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

