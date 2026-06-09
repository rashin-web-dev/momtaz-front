import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { authedBaseQuery } from '../baseConfig'

export const verifyAPI = createApi({
  reducerPath: 'verifyAPI',
  baseQuery: authedBaseQuery,
  endpoints: (builder) => ({
    verifyUser: builder.mutation({
      query: (loginUser) => ({
        url: 'accounts/verify/',
        method: 'POST',
        body: loginUser,
      }),
      invalidatesTags: ['users'],
    }),
  }),
})
export const { useVerifyUserMutation } = verifyAPI


