import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { authedBaseQuery } from '../baseConfig'

export const loginAPI = createApi({
  reducerPath: 'loginAPI',
  baseQuery: authedBaseQuery,
  endpoints: (builder) => ({
    loginUser: builder.mutation({
      query: (creds) => ({
        url: '/accounts/login/',
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: typeof creds === 'string' ? creds : new URLSearchParams(creds).toString(),
      }),
      invalidatesTags: ['users'],
    }),
  }),
})
export const { useLoginUserMutation } = loginAPI


