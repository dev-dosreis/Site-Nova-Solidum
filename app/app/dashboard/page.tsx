'use client'

import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'

export default function DashboardPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const searchParams = useSearchParams()
  const [showSuccess, setShowSuccess] = useState(false)

  useEffect(() => {
    // Verificar se veio do onboarding com sucesso
    if (searchParams.get('success') === 'true') {
      setShowSuccess(true)
      // Remover query param após 5 segundos
      setTimeout(() => {
        router.replace('/app/dashboard')
      }, 5000)
    }
  }, [searchParams, router])

  useEffect(() => {
    // Proteger rota: redirecionar para login se não autenticado
    if (status === 'unauthenticated') {
      router.push('/app/login')
    }
  }, [status, router])

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-gray-lighter flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-red"></div>
          <p className="mt-4 text-gray">Carregando...</p>
        </div>
      </div>
    )
  }

  if (status === 'unauthenticated') {
    return null // Redirecionamento em andamento
  }

  return (
    <div className="min-h-screen bg-gray-lighter py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        {showSuccess && (
          <div className="mb-6 bg-green-500/10 border border-green-500 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <svg
                className="w-6 h-6 text-green-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <div>
                <p className="text-green-700 font-medium">Cadastro realizado com sucesso!</p>
                <p className="text-sm text-green-600">
                  Bem-vindo à Nova Solidum Finances. Em breve entraremos em contato.
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="bg-white rounded-xl shadow-lg p-8 md:p-12">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-navy mb-2">
              Bem-vindo, {session?.user?.name || 'Usuário'}!
            </h1>
            <p className="text-lg text-gray">
              Dashboard em construção
            </p>
          </div>

          <div className="border border-gray-lighter rounded-lg p-6 mb-6">
            <h2 className="text-xl font-semibold text-navy mb-4">Status da Conta</h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-gray">Email:</span>
                <span className="font-medium text-navy">{session?.user?.email}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray">Status do Cadastro:</span>
                <span className="px-3 py-1 bg-green-500/10 text-green-700 rounded-full text-sm font-medium">
                  Em Análise
                </span>
              </div>
            </div>
          </div>

          <div className="border border-gray-lighter rounded-lg p-6 mb-6">
            <h2 className="text-xl font-semibold text-navy mb-4">Próximos Passos</h2>
            <ul className="space-y-3 text-gray">
              <li className="flex items-start gap-3">
                <svg
                  className="w-5 h-5 text-red mt-0.5 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span>Cadastro enviado com sucesso</span>
              </li>
              <li className="flex items-start gap-3">
                <svg
                  className="w-5 h-5 text-gray mt-0.5 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span>Aguardando análise de documentos (KYC)</span>
              </li>
              <li className="flex items-start gap-3">
                <svg
                  className="w-5 h-5 text-gray mt-0.5 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span>Ativação da conta após aprovação</span>
              </li>
            </ul>
          </div>

          <div className="border border-gray-lighter rounded-lg p-6">
            <h2 className="text-xl font-semibold text-navy mb-4">Ações Rápidas</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <Link
                href="/app/quote"
                className="px-6 py-3 bg-red text-white rounded-lg hover:bg-red-dark transition-colors font-medium shadow-red text-center"
              >
                Ver Cotação
              </Link>
              <Link
                href="/status"
                className="px-6 py-3 bg-gray text-white rounded-lg hover:bg-gray-dark transition-colors font-medium text-center"
              >
                Status do Sistema
              </Link>
            </div>
          </div>

          <div className="mt-8 p-4 bg-gray-lighter rounded-lg">
            <p className="text-sm text-gray text-center">
              Precisa de ajuda? Entre em contato:{' '}
              <a
                href="https://wa.me/5511914998141"
                target="_blank"
                rel="noopener noreferrer"
                className="text-red hover:underline font-medium"
              >
                WhatsApp
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
