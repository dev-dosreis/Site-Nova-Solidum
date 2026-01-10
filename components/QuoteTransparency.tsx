'use client'

import { useState, useEffect } from 'react'
import { format } from 'date-fns'

export default function QuoteTransparency() {
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null)
  const spread = 1.5 // Spread fixo de 1.5%

  useEffect(() => {
    // Simular atualização a cada 30 segundos
    const interval = setInterval(() => {
      setLastUpdate(new Date())
    }, 30000)

    setLastUpdate(new Date())
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="bg-gray-lighter rounded-lg p-6 max-w-3xl mx-auto">
      <h3 className="text-xl font-bold text-navy mb-4">
        Como Calculamos a Cotação
      </h3>
      <div className="space-y-3 text-gray">
        <p>
          <strong>Fonte de preço:</strong> Cotação em tempo real
        </p>
        <p>
          <strong>Spread/taxa:</strong> {spread}%
        </p>
        {lastUpdate && (
          <p>
            <strong>Última atualização:</strong>{' '}
            {format(lastUpdate, "dd/MM/yyyy 'às' HH:mm")}
          </p>
        )}
      </div>
    </div>
  )
}
