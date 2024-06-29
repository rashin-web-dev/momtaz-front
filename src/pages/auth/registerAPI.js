import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const registerAPI = createApi({
    reducerPath: 'registerAPI',
    // baseQuery: fetchBaseQuery({ baseUrl: 'https://api.momtaz-academy.ir' }),
    baseQuery: fetchBaseQuery({ baseUrl: 'https://api.momtaz-academy.ir' }),
    endpoints: (builder) => ({
        createUser: builder.mutation({
            query: (newUser) => ({
                url: '/accounts/register/',
                method: 'POST',
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded",
                },
                body: newUser,
                // credentials: "include"
            }),
            invalidatesTags: ['users'],
            
        }),
        updateUser: builder.mutation({
            query: (User ) => ({
                url: `accounts/update-user/${User.id}/`,
                method: 'PUT', 
                // credentials: "include",  
                body: User,
            }),
            invalidatesTags: ['User'],
        }),
        updateUserProfile: builder.mutation({
            query: (User) => {
                console.log(User); // Print the User object to the console
        
                const formData = new FormData();
                formData.append('main_img', User.main_img); // Append the file to FormData
        
                return {
                    url: `accounts/update-user-profile/${User.id}/`,
                    method: 'PUT',
                    // credentials: 'include',
                    // headers: {
                    //     Accept: 'application/json, text/plain, */*',
                    // },
                    headers: {
                        'Accept': 'application/json',
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData, // Use the FormData object directly as the body
                };
            },
            invalidatesTags: ['User'],
        }),
        ChangePassword: builder.mutation({
            query: (data ) => ({
                url: `accounts/change-password/${data.id}`,
                // url: `accounts/change-password/187`,
                method: 'PUT',   
                body: data,
            }),
            invalidatesTags: ['password'],
        }),
        RememberPasswordAPI: builder.mutation({
            query: (mobile_number ) => ({
                url: `accounts/remember-password/`,
                method: 'POST', 
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded",
                },  
                body: mobile_number,
            }),
            invalidatesTags: ['password'],
        }),


    })
})
export const { useCreateUserMutation, useUpdateUserMutation, useUpdateUserProfileMutation, useChangePasswordMutation, useRememberPasswordAPIMutation } = registerAPI;

