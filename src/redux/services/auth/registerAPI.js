import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { authedBaseQuery } from '../baseConfig'

export const registerAPI = createApi({
  reducerPath: 'registerAPI',
  baseQuery: authedBaseQuery,
  endpoints: (builder) => ({
    createUser: builder.mutation({
      query: (newUser) => ({
        url: '/accounts/register/',
        method: 'POST',
        body: newUser,
      }),
      invalidatesTags: ['users'],
    }),
    updateUser: builder.mutation({
      query: (User) => ({
        url: `/accounts/update-user/${User.id}/`,
        method: 'PUT',
        body: User,
      }),
      invalidatesTags: ['User'],
    }),
    updateUserProfile: builder.mutation({
      query: (User) => {
        const formData = new FormData()
        if (User.main_img) formData.append('main_img', User.main_img)
        return {
          url: `/accounts/update-user-profile/${User.id}/`,
          method: 'PUT',
          body: formData,
        }
      },
      invalidatesTags: ['User'],
    }),
    ChangePassword: builder.mutation({
      query: (data) => ({
        url: `/accounts/change-password/${data.id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['password'],
    }),
    RememberPasswordAPI: builder.mutation({
      query: (mobile_number) => ({
        url: '/accounts/remember-password/',
        method: 'POST',
        body: mobile_number,
      }),
      invalidatesTags: ['password'],
    }),
  }),
})
export const { useCreateUserMutation, useUpdateUserMutation, useUpdateUserProfileMutation, useChangePasswordMutation, useRememberPasswordAPIMutation } = registerAPI


