import { createApi } from '@reduxjs/toolkit/query/react'
import { fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { isServer } from '@/lib/env'
import { API_BASE } from '@/lib/api'

export type User = {
  id: string
  name: string
  family: string
  mobile_number: string
  role: string
}

const baseQuery = fetchBaseQuery({
  baseUrl: API_BASE,
  credentials: 'include',
  prepareHeaders: (headers, { getState }) => {
    if (isServer()) {
      const serverApi = (global as unknown as { serverAPI?: { request?: Request } }).serverAPI
      const csrf = serverApi?.request?.headers.get('x-csrftoken')
      if (csrf) headers.set('X-CSRFToken', csrf)
    }
    return headers
  },
})

export const authAPI = createApi({
  reducerPath: 'authAPI',
  baseQuery,
  endpoints: (builder) => ({
    login: builder.mutation<{ access: string; refresh: string }, { mobile_number: string; password: string }>({
      query: (payload) => ({
        url: '/accounts/login/',
        method: 'POST',
        body: new URLSearchParams({
          mobile_number: payload.mobile_number,
          password: payload.password,
        }),
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      }),
      transformResponse: (response: { access: string; refresh: string }) => response,
      invalidatesTags: [{ type: 'Session', id: 'CURRENT' }],
    }),
    refresh: builder.mutation<{ access: string }, { refresh: string }>({
      query: (payload) => ({
        url: '/api/token/refresh/',
        method: 'POST',
        body: JSON.stringify({ refresh: payload.refresh }),
        headers: { 'Content-Type': 'application/json' },
      }),
      invalidatesTags: [{ type: 'Session', id: 'CURRENT' }],
    }),
    logout: builder.mutation<void, void>({
      query: () => ({ url: '/accounts/LogoutUserAPI/', method: 'POST' }),
      invalidatesTags: [{ type: 'Session', id: 'CURRENT' }],
    }),
    me: builder.query<User, void>({
      query: () => ({ url: '/accounts/me/', method: 'GET' }),
      providesTags: [{ type: 'Session', id: 'CURRENT' }],
    }),
  }),
})

export const { useLoginMutation, useRefreshMutation, useLogoutMutation, useMeQuery } = authAPI
