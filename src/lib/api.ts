export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://momtaz.onrender.com'

export function buildApiUrl(path) {
  if (!path) return API_BASE_URL
  return path.startsWith('http') ? path : API_BASE_URL + path
}

export async function apiClient(path, options = {}) {
  const url = buildApiUrl(path)
  const res = await fetch(url, {
    ...options,
    headers: {
      ...(options.headers || {}),
    },
  })
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    try {
      return { ok: false, status: res.status, error: JSON.parse(text) }
    } catch {
      return { ok: false, status: res.status, error: text || res.statusText }
    }
  }
  const contentType = res.headers.get('content-type') || ''
  if (contentType.includes('application/json')) return res.json()
  return res.blob()
}

export function serializeForm(data) {
  if (data instanceof FormData) return data
  if (data instanceof URLSearchParams) return data
  if (typeof data === 'string') return data
  return new URLSearchParams(
    Object.fromEntries(
      Object.entries(data).filter(([, v]) => v !== undefined && v !== null)
    )
  ).toString()
}

export function getAuthHeaders() {
  if (typeof document === 'undefined') return {}
  const token = document.cookie.match(/(?:^|;\s*)authToken=([^;]+)/)?.[1]
  const csrf = document.cookie.match(/csrftoken=([^;]+)/)?.[1]
  return {
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(csrf ? { 'X-CSRFToken': csrf } : {}),
  }
}
