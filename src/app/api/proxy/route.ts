import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { serializeForm } from '@/lib/api'

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'https://momtaz.onrender.com'

export const config = {
  runtime: 'nodejs',
}

function csrfFromReq(req: NextRequest) {
  const cookieHeader = req.headers.get('cookie') ?? ''
  const match = cookieHeader.match(/(?:^|;\s*)csrftoken=([^;]+)/)
  return match ? decodeURIComponent(match[1]) : ''
}

function getSessionToken() {
  return cookies().get('authToken')?.value ?? cookies().get('sessionToken')?.value
}

async function apiFetch(path: string, init: RequestInit = {}, csrf?: string) {
  const url = path.startsWith('http') ? path : `${API_BASE}${path}`
  const isAuth = /^\/(accounts|api\/token|panel|user)/.test(path)

  const csrfToken = isAuth
    ? csrf ??
      (typeof globalThis.document !== 'undefined'
        ? globalThis.document.cookie.match(/csrftoken=([^;]+)/)?.[1]
        : '')
    : undefined

  const headers: Record<string, string> = {
    ...(typeof init.headers === 'object' && !(init.headers instanceof Headers)
      ? (init.headers as Record<string, string>)
      : {}),
    ...(csrfToken ? { 'X-CSRFToken': csrfToken } : {}),
  }

  if (!isAuth && !(init.body instanceof FormData) && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json'
  }

  const token = getSessionToken()
  if (token) headers['Authorization'] = `Bearer ${token}`

  const res = await fetch(url, {
    ...init,
    headers,
    ...(isAuth && { credentials: 'include' }),
  })

  if (!res.ok) {
    const text = await res.text().catch(() => res.statusText)
    const parsed = Object.fromEntries(new URLSearchParams(text)) || { message: text }
    return NextResponse.json(
      { ok: false as const, status: res.status, error: parsed },
      { status: res.status }
    )
  }

  const contentType = res.headers.get('content-type') || ''
  if (contentType.includes('application/json')) return res.json()
  return res.blob()
}

export async function GET(req: NextRequest) {
  const search = req.nextUrl.searchParams.get('path') || req.nextUrl.searchParams.get('url') || '/'
  const data = await apiFetch(search, { method: 'GET' }, csrfFromReq(req))
  return NextResponse.json(data)
}

export async function POST(req: NextRequest) {
  const contentType = req.headers.get('content-type') || ''
  let body = undefined
  if (contentType.includes('multipart/form-data') || contentType.includes('application/x-www-form-urlencoded')) {
    body = await req.text()
  } else {
    body = await req.json()
  }

  const result = await apiFetch('/accounts/login/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: serializeForm(body) as unknown as BodyInit,
  } as RequestInit, csrfFromReq(req))
  return NextResponse.json(result)
}

export async function PUT(req: NextRequest) {
  const body = await req.json().catch(() => ({}))
  const data = await apiFetch('/__proxy__', { method: 'PUT', body: JSON.stringify(body) }, csrfFromReq(req))
  return NextResponse.json(data)
}

export async function DELETE(req: NextRequest) {
  const data = await apiFetch('/__proxy__', { method: 'DELETE' }, csrfFromReq(req))
  return NextResponse.json(data)
}
