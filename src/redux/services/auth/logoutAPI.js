import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { authedBaseQuery } from '../baseConfig'

export const logoutAPI = createApi({
  reducerPath: 'logoutAPI',
  baseQuery: authedBaseQuery,
  endpoints: (builder) => ({
    logoutUser: builder.query({
      query: () => '/accounts/LogoutUserAPI/',
      providesTags: ['logout'],
    }),
  }),
})
export const { useLogoutUserQuery } = logoutAPI


