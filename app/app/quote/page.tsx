'use client'

import { useState, useEffect } from 'react'
import CryptoCard from '@/components/CryptoCard'
import QuoteTransparency from '@/components/QuoteTransparency'

interface QuoteData {
  coinId: string
  symbol: string
  price: number
  change24h: number
  updatedAt: string
}

export default function QuotePage() {
  const [quotes, setQuotes] = useState<QuoteData[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const cryptos = [
    { coinId: 'bitcoin', symbol: 'BTC', name: 'Bitcoin', iconEmoji: '₿' },
    { coinId: 'ethereum', symbol: 'ETH', name: 'Ethereum', icon: '/assets/Etherum-logo.png' },
    { coinId: 'solana', symbol: 'SOL', name: 'Solana', icon: '/assets/Solana-coin.png' },
    { coinId: 'binancecoin', symbol: 'BNB', name: 'BNB', icon: '/assets/Bnb-coin.png' },
    { coinId: 'tether', symbol: 'USDT', name: 'Tether', icon: '/assets/Thether-coin.png' },
    { coinId: 'usd-coin', symbol: 'USDC', name: 'USD Coin', icon: '/assets/Usd-Coin.png' },
  ]

  const fetchQuotes = async () => {
    try {
      setLoading(true)
      setError(null)

      const coinIds = cryptos.map((c) => c.coinId).join(',')
      const response = await fetch(`/api/quote?symbols=${coinIds}`)

      if (!response.ok) {
        throw new Error('Erro ao buscar cotações')
      }

      const data = await response.json()
      setQuotes(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro desconhecido')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchQuotes()
    // Atualizar a cada 30 segundos
    const interval = setInterval(fetchQuotes, 30000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-gray-lighter py-12">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-navy mb-4">Cotação de Criptomoedas</h1>
          <p className="text-lg text-gray">
            Acompanhe as cotações em tempo real das principais criptomoedas
          </p>
        </div>

        {/* Transparency Section */}
        <div className="mb-8">
          <QuoteTransparency />
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red/10 border border-red rounded-lg p-4 mb-6">
            <p className="text-red font-medium mb-2">Erro ao carregar cotações:</p>
            <p className="text-sm text-red mb-2">{error}</p>
            <button
              onClick={fetchQuotes}
              className="px-4 py-2 bg-red text-white rounded-lg hover:bg-red-dark transition-colors text-sm font-medium"
            >
              Tentar novamente
            </button>
          </div>
        )}

        {/* Loading State */}
        {loading && !quotes.length && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cryptos.map((crypto) => (
              <div
                key={crypto.coinId}
                className="bg-white rounded-lg p-6 shadow-md animate-pulse"
              >
                <div className="h-8 bg-gray-lighter rounded mb-4"></div>
                <div className="h-6 bg-gray-lighter rounded mb-2"></div>
                <div className="h-4 bg-gray-lighter rounded w-20"></div>
              </div>
            ))}
          </div>
        )}

        {/* Quotes Grid */}
        {!loading && quotes.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {cryptos.map((crypto) => (
              <CryptoCard
                key={crypto.coinId}
                coinId={crypto.coinId}
                symbol={crypto.symbol}
                name={crypto.name}
                icon={crypto.icon}
                iconEmoji={crypto.iconEmoji}
              />
            ))}
          </div>
        )}

        {/* Refresh Button */}
        <div className="flex justify-center">
          <button
            onClick={fetchQuotes}
            disabled={loading}
            className="px-8 py-3 bg-red text-white rounded-lg hover:bg-red-dark transition-colors font-medium shadow-red disabled:bg-gray disabled:cursor-not-allowed"
          >
            {loading ? 'Atualizando...' : 'Atualizar Cotações'}
          </button>
        </div>
      </div>
    </div>
  )
}
