import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const loginAPI = createApi({
    reducerPath: 'loginAPI',
    baseQuery: fetchBaseQuery({ baseUrl: 'https://api.momtaz-academy.ir' }),
    endpoints: (builder) => ({
        loginUser: builder.mutation({
            query: (newUser) => {
                console.log(newUser); // Log the newUser parameter
    
                // Get CSRF Token from cookie
                const csrfToken = document.cookie.replace(/(?:(?:^|.*;\s*)csrftoken\s*\=\s*([^;]*).*$)|^.*$/, "$1");
                // function getCookieValue(cookieName) {
                //     const cookieString = document.cookie;
                //     const cookies = cookieString.split('; ');
                
                //     for (let i = 0; i < cookies.length; i++) {
                //         const cookie = cookies[i].split('=');
                //         if (cookie[0] === cookieName) {
                //             // console.log(cookieName)
                //             return cookie[1];
                //         }
                //     }
                
                //     return null;
                // }
                
                // Retrieve the CSRF token from the 'csrftoken' cookie
                // const csrfToken = getCookieValue('csrftoken');
                
                // Check if CSRF token is retrieved successfully
                if (csrfToken) {
                    console.log('CSRF Token:', csrfToken);
                } else {
                    console.error('CSRF Token not found in cookie');
                }
                return {
                    url: 'api/token/',
                    method: 'POST',
                    headers: {
                        'Accept': 'application/json',
                        'Content-Type': 'application/x-www-form-urlencoded',
                        'X-CSRFToken': csrfToken, // Include CSRF Token in headers
                    },
                    body: new URLSearchParams(newUser).toString(), // Encode newUser object as form data
                };
            },
            invalidatesTags: ['users'],
        }),
    })
})
export const { useLoginUserMutation } = loginAPI;

