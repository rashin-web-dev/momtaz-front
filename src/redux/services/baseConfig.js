import { fetchBaseQuery } from '@reduxjs/toolkit/query'
import { API_BASE_URL, getAuthHeaders } from '../../lib/api'

export const publicBaseQuery = fetchBaseQuery({
  baseUrl: API_BASE_URL,
})

export const authedBaseQuery = fetchBaseQuery({
  baseUrl: API_BASE_URL,
  credentials: 'include',
  prepareHeaders: (headers) => {
    const authHeaders = getAuthHeaders()
    Object.assign(headers, authHeaders)
    return headers
  },
})
