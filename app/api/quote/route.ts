import { NextRequest, NextResponse } from 'next/server'

// CoinGecko API mapping
const COINGECKO_IDS: Record<string, string> = {
  bitcoin: 'bitcoin',
  ethereum: 'ethereum',
  solana: 'solana',
  binancecoin: 'binancecoin',
  tether: 'tether',
  'usd-coin': 'usd-coin',
}

// Binance API mapping
const BINANCE_SYMBOLS: Record<string, string | null> = {
  bitcoin: 'BTCUSDT',
  ethereum: 'ETHUSDT',
  solana: 'SOLUSDT',
  binancecoin: 'BNBUSDT',
  tether: null, // USDT is stablecoin
  'usd-coin': 'USDCUSDT',
}

interface QuoteData {
  coinId: string
  symbol: string
  price: number
  change24h: number
  updatedAt: string
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const coinIdsParam = searchParams.get('symbols')

  if (!coinIdsParam) {
    return NextResponse.json(
      { error: 'Parâmetro symbols é obrigatório' },
      { status: 400 }
    )
  }

  const coinIds = coinIdsParam.split(',').map((id) => id.trim())

  try {
    // Tentar CoinGecko primeiro
    const coingeckoIds = coinIds
      .map((id) => COINGECKO_IDS[id])
      .filter(Boolean)
      .join(',')

    let quotes: QuoteData[] = []

    if (coingeckoIds) {
      try {
        const response = await fetch(
          `https://api.coingecko.com/api/v3/simple/price?ids=${coingeckoIds}&vs_currencies=usd&include_24hr_change=true`,
          {
            next: { revalidate: 30 }, // Cache de 30 segundos
          }
        )

        if (response.ok) {
          const data = await response.json()

          quotes = coinIds
            .map((coinId) => {
              const geckoId = COINGECKO_IDS[coinId]
              if (!geckoId || !data[geckoId]) return null

              return {
                coinId,
                symbol: coinId.toUpperCase(),
                price: data[geckoId].usd || 0,
                change24h: data[geckoId].usd_24h_change || 0,
                updatedAt: new Date().toISOString(),
              }
            })
            .filter(Boolean) as QuoteData[]
        }
      } catch (error) {
        console.error('CoinGecko error:', error)
      }
    }

    // Fallback para Binance se CoinGecko falhou
    if (quotes.length === 0) {
      const binancePromises = coinIds
        .map((coinId) => {
          const symbol = BINANCE_SYMBOLS[coinId]
          if (!symbol) return null

          return fetch(`https://api.binance.com/api/v3/ticker/24hr?symbol=${symbol}`)
            .then((res) => res.json())
            .then((data) => {
              if (data && data.lastPrice) {
                return {
                  coinId,
                  symbol: coinId.toUpperCase(),
                  price: parseFloat(data.lastPrice),
                  change24h: parseFloat(data.priceChangePercent) || 0,
                  updatedAt: new Date().toISOString(),
                }
              }
              return null
            })
            .catch(() => null)
        })
        .filter(Boolean)

      quotes = (await Promise.all(binancePromises)).filter(Boolean) as QuoteData[]
    }

    // Se tudo falhar, retornar mock para desenvolvimento
    if (quotes.length === 0) {
      quotes = coinIds.map((coinId) => ({
        coinId,
        symbol: coinId.toUpperCase(),
        price: 0,
        change24h: 0,
        updatedAt: new Date().toISOString(),
      }))
    }

    return NextResponse.json(quotes, {
      headers: {
        'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=60',
      },
    })
  } catch (error) {
    console.error('Quote API error:', error)
    return NextResponse.json(
      { error: 'Erro ao buscar cotações' },
      { status: 500 }
    )
  }
}
