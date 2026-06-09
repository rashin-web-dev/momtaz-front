import { NextRequest, NextResponse } from 'next/server'
import { apiFetch } from '@/server/api/fetch'

export const config = {
  runtime: 'nodejs',
}

export async function GET() {
  const data = await apiFetch('/course/courses/?is_active=true', { method: 'GET' })

  if (!data || data.ok === false) {
    const errorPayload = data as { error?: Record<string, string[]> } | null
    const firstError = Object.values(errorPayload?.error ?? {}).flat()?.[0] ?? 'Failed to load courses'
    return NextResponse.json({ error: firstError }, { status: 500 })
  }

  return NextResponse.json(data)
}
