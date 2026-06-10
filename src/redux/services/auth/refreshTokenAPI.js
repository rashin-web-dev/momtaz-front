import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { authedBaseQuery } from '../baseConfig'

export const refreshAPI = createApi({
  reducerPath: 'refreshAPI',
  baseQuery: authedBaseQuery,
  endpoints: (builder) => ({
    refreshUser: builder.mutation({
      query: (authToken) => ({
        url: 'api/token/refresh/',
        method: 'POST',
        body: authToken,
      }),
      invalidatesTags: ['authToken'],
    }),
  }),
})
export const { useRefreshUserMutation } = refreshAPI


