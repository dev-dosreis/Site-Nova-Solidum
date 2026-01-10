'use client'

import { useState, useEffect } from 'react'

interface StatusData {
  status: string
  timestamp: string
  services: {
    quote: {
      status: 'online' | 'offline'
      latency: number | null
      lastUpdate: string | null
    }
  }
  latency: number
}

export default function StatusPage() {
  const [statusData, setStatusData] = useState<StatusData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchStatus = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await fetch('/api/status')
      if (!response.ok) {
        throw new Error('Erro ao buscar status')
      }
      const data = await response.json()
      setStatusData(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro desconhecido')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchStatus()
    // Auto-refresh a cada 30 segundos
    const interval = setInterval(fetchStatus, 30000)
    return () => clearInterval(interval)
  }, [])

  const formatTimestamp = (timestamp: string | null): string => {
    if (!timestamp) return 'N/A'
    try {
      const date = new Date(timestamp)
      return date.toLocaleString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      })
    } catch {
      return timestamp
    }
  }

  return (
    <div className="min-h-screen bg-gray-lighter py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-navy mb-2">Status do Sistema</h1>
            <p className="text-gray">Monitoramento em tempo real dos serviços</p>
          </div>

          {loading && (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-red"></div>
              <p className="mt-4 text-gray">Carregando status...</p>
            </div>
          )}

          {error && (
            <div className="bg-red/10 border border-red rounded-lg p-4 mb-6">
              <p className="text-red font-medium">Erro:</p>
              <p className="text-sm text-red">{error}</p>
              <button
                onClick={fetchStatus}
                className="mt-2 px-4 py-2 bg-red text-white rounded-lg hover:bg-red-dark transition-colors text-sm font-medium"
              >
                Tentar novamente
              </button>
            </div>
          )}

          {statusData && (
            <div className="space-y-6">
              {/* Overall Status */}
              <div className="border border-gray-lighter rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-navy">Status Geral</h2>
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-3 h-3 rounded-full ${
                        statusData.status === 'ok' ? 'bg-green-500' : 'bg-red'
                      }`}
                    />
                    <span className="text-sm font-medium text-gray capitalize">
                      {statusData.status}
                    </span>
                  </div>
                </div>
                <div className="space-y-2 text-sm text-gray">
                  <p>
                    <strong>Timestamp:</strong> {formatTimestamp(statusData.timestamp)}
                  </p>
                  <p>
                    <strong>Latência total:</strong> ~{statusData.latency}ms
                  </p>
                </div>
              </div>

              {/* Quote Service */}
              <div className="border border-gray-lighter rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-navy">API de Cotação</h2>
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-3 h-3 rounded-full ${
                        statusData.services.quote.status === 'online'
                          ? 'bg-green-500'
                          : 'bg-red'
                      }`}
                    />
                    <span className="text-sm font-medium text-gray capitalize">
                      {statusData.services.quote.status === 'online' ? 'Online' : 'Offline'}
                    </span>
                  </div>
                </div>
                <div className="space-y-2 text-sm text-gray">
                  {statusData.services.quote.latency !== null && (
                    <p>
                      <strong>Latência:</strong> ~{statusData.services.quote.latency}ms
                    </p>
                  )}
                  {statusData.services.quote.lastUpdate && (
                    <p>
                      <strong>Última atualização:</strong>{' '}
                      {formatTimestamp(statusData.services.quote.lastUpdate)}
                    </p>
                  )}
                  {!statusData.services.quote.lastUpdate && (
                    <p className="text-red">Nenhuma atualização disponível</p>
                  )}
                </div>
              </div>

              {/* Refresh Button */}
              <div className="flex justify-end pt-4 border-t border-gray-lighter">
                <button
                  onClick={fetchStatus}
                  disabled={loading}
                  className="px-6 py-2 bg-red text-white rounded-lg hover:bg-red-dark transition-colors font-medium shadow-red disabled:bg-gray disabled:cursor-not-allowed"
                >
                  {loading ? 'Atualizando...' : 'Atualizar'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
