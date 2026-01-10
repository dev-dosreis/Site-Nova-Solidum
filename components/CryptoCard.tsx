'use client'

import Image from 'next/image'
import { useState, useEffect } from 'react'

interface CryptoCardProps {
  coinId: string
  symbol: string
  name: string
  icon?: string
  iconEmoji?: string
}

interface CryptoPrice {
  price: number | null
  change24h: number | null
  loading: boolean
  error: string | null
  updatedAt: Date | null
}

export default function CryptoCard({
  coinId,
  symbol,
  name,
  icon,
  iconEmoji,
}: CryptoCardProps) {
  const [priceData, setPriceData] = useState<CryptoPrice>({
    price: null,
    change24h: null,
    loading: true,
    error: null,
    updatedAt: null,
  })

  const fetchPrice = async () => {
    setPriceData((prev) => ({ ...prev, loading: true, error: null }))
    
    try {
      const response = await fetch(`/api/quote?symbols=${coinId}`)
      
      if (!response.ok) {
        throw new Error('Erro ao buscar cotação')
      }
      
      const data = await response.json()
      const coinData = Array.isArray(data)
        ? data.find((item: any) => item.coinId === coinId)
        : data
      
      if (coinData && coinData.price) {
        setPriceData({
          price: coinData.price,
          change24h: coinData.change24h || 0,
          loading: false,
          error: null,
          updatedAt: new Date(),
        })
      } else {
        throw new Error('Dados não encontrados')
      }
    } catch (error) {
      setPriceData({
        price: null,
        change24h: null,
        loading: false,
        error: error instanceof Error ? error.message : 'Erro desconhecido',
        updatedAt: null,
      })
    }
  }

  useEffect(() => {
    fetchPrice()
    // Atualizar a cada 30 segundos
    const interval = setInterval(fetchPrice, 30000)
    return () => clearInterval(interval)
  }, [coinId])

  const formatPrice = (price: number | null) => {
    if (price === null) return null
    
    if (price > 1) {
      return `$${price.toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`
    }
    
    return `$${price.toLocaleString('en-US', {
      minimumFractionDigits: 4,
      maximumFractionDigits: 6,
    })}`
  }

  const formatChange = (change: number | null) => {
    if (change === null) return null
    
    const sign = change >= 0 ? '+' : ''
    return `${sign}${change.toFixed(2)}%`
  }

  return (
    <div className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow border border-gray-lighter min-w-[280px]">
      <div className="flex items-center gap-3 mb-4">
        {iconEmoji ? (
          <div className="text-3xl">{iconEmoji}</div>
        ) : icon ? (
          <Image
            src={icon}
            alt={name}
            width={32}
            height={32}
            className="w-8 h-8"
          />
        ) : (
          <div className="w-8 h-8 bg-gray-lighter rounded-full" />
        )}
        <div>
          <h3 className="font-semibold text-navy">{name}</h3>
          <p className="text-sm text-gray">{symbol}</p>
        </div>
      </div>

      <div className="space-y-2">
        {/* Price */}
        <div>
          {priceData.loading ? (
            <div className="h-6 bg-gray-lighter rounded animate-pulse" />
          ) : priceData.error ? (
            <div className="text-sm text-red">
              {priceData.error}
              <button
                onClick={fetchPrice}
                className="ml-2 text-red-dark hover:underline"
              >
                Tentar novamente
              </button>
            </div>
          ) : priceData.price !== null ? (
            <div className="text-xl font-bold text-navy">
              {formatPrice(priceData.price)}
            </div>
          ) : (
            <div className="text-sm text-gray">Carregando...</div>
          )}
        </div>

        {/* Change */}
        <div>
          {priceData.loading ? (
            <div className="h-5 bg-gray-lighter rounded animate-pulse w-20" />
          ) : priceData.change24h !== null ? (
            <span
              className={`text-sm font-medium ${
                priceData.change24h >= 0
                  ? 'text-green-600'
                  : priceData.change24h < 0
                  ? 'text-red'
                  : 'text-gray'
              }`}
            >
              {formatChange(priceData.change24h)}
            </span>
          ) : (
            <span className="text-sm text-gray">--</span>
          )}
        </div>

        {/* Updated At */}
        {priceData.updatedAt && (
          <p className="text-xs text-gray">
            Atualizado há{' '}
            {Math.floor(
              (Date.now() - priceData.updatedAt.getTime()) / 1000 / 60
            )}{' '}
            min
          </p>
        )}
      </div>
    </div>
  )
}
