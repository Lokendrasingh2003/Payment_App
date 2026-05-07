import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    await request.json()
  } catch {
    // This gateway is mocked and does not require request content.
  }

  const rand = Math.random()

  if (rand < 0.6) {
    return NextResponse.json({ status: 'success' })
  }

  if (rand < 0.85) {
    return NextResponse.json({
      status: 'failed',
      reason: 'Insufficient funds'
    })
  }

  await new Promise(resolve => setTimeout(resolve, 8000))

  return NextResponse.json({ status: 'timeout' })
}
