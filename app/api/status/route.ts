import { NextRequest, NextResponse } from 'next/server'

/**
 * API Route para health check e status dos serviços
 */
export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  try {
    const startTime = Date.now()

    // Testar API de cotação
    let quoteStatus: 'online' | 'offline' = 'offline'
    let quoteLatency: number | null = null
    let lastUpdate: string | null = null

    try {
      const quoteStart = Date.now()
      const quoteResponse = await fetch(
        `${request.nextUrl.origin}/api/quote?symbols=bitcoin`,
        {
          method: 'GET',
          headers: {
            'Cache-Control': 'no-cache',
          },
        }
      )
      const quoteLatencyMs = Date.now() - quoteStart

      if (quoteResponse.ok) {
        quoteStatus = 'online'
        quoteLatency = quoteLatencyMs
        lastUpdate = new Date().toISOString()
      }
    } catch (error) {
      console.error('Erro ao testar API de cotação:', error)
    }

    const totalLatency = Date.now() - startTime

    return NextResponse.json(
      {
        status: 'ok',
        timestamp: new Date().toISOString(),
        services: {
          quote: {
            status: quoteStatus,
            latency: quoteLatency,
            lastUpdate,
          },
        },
        latency: totalLatency,
      },
      {
        status: 200,
        headers: {
          'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=60',
        },
      }
    )
  } catch (error) {
    console.error('Erro no status check:', error)
    return NextResponse.json(
      {
        status: 'error',
        timestamp: new Date().toISOString(),
        error: error instanceof Error ? error.message : 'Erro desconhecido',
      },
      { status: 500 }
    )
  }
}
