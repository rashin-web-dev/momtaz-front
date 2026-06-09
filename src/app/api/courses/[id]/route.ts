import { NextRequest, NextResponse } from 'next/server'
import { apiFetch } from '@/lib/api'

export const runtime = 'nodejs'

export async function GET(req: NextRequest) {
  const id = req.nextUrl.searchParams.get('id')
  if (!id) return NextResponse.json({ ok: false, error: 'Missing id' }, { status: 400 })

  const data = await apiFetch(`/course/courses/${id}/`, { method: 'GET', revalidate: 1800 })
  return NextResponse.json(data)
}
