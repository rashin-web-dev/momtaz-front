import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/server/auth/session'
import { revalidatePath, revalidateTag } from 'next/cache'
import { auth } from '@/server/data/queries'

export const config = {
  runtime: 'nodejs',
}

export async function GET() {
  const result = await auth.getPanel()
  return NextResponse.json(result)
}

export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 })

  const body = await req.json().catch(() => null)
  if (!body) return NextResponse.json({ ok: false, error: 'Invalid body' }, { status: 400 })

  const updated = await auth.updateProfile(session.user.id, body)
  revalidateTag('profile')
  revalidatePath('/panel')

  return NextResponse.json({ ok: true, data: updated })
}
