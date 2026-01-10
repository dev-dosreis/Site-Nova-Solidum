'use client'

import { useState } from 'react'
import { onboardingStorage, OnboardingData } from '@/lib/onboarding/storage'
import { useRouter } from 'next/navigation'

interface ReviewStepProps {
  onComplete: () => void
  onBack: () => void
}

export default function ReviewStep({ onComplete, onBack }: ReviewStepProps) {
  const router = useRouter()
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const data = onboardingStorage.get()

  const handleSubmit = async () => {
    if (!data) {
      setError('Dados não encontrados. Por favor, recomece o cadastro.')
      return
    }

    setSubmitting(true)
    setError(null)

    try {
      // Preparar FormData para envio
      const formDataToSend = new FormData()

      // Adicionar dados do formulário como JSON
      const formDataJSON = {
        accountType: data.personalData?.accountType || 'PF',
        account: data.account,
        personalData: data.personalData,
        address: data.address,
      }

      formDataToSend.append('formData', JSON.stringify(formDataJSON))

      // Adicionar arquivos do window (temporário)
      if (typeof window !== 'undefined' && (window as any).__onboarding_documents) {
        const documents = (window as any).__onboarding_documents
        console.log('📎 Documentos disponíveis no window:', {
          total: Object.keys(documents).length,
          files: Object.keys(documents).filter(k => documents[k] instanceof File),
        })
        
        let filesAdded = 0
        Object.entries(documents).forEach(([key, file]) => {
          if (file instanceof File) {
            formDataToSend.append(key, file)
            filesAdded++
            console.log(`  ✓ ${key}: ${file.name} (${(file.size / 1024).toFixed(2)} KB)`)
          }
        })
        
        console.log(`✅ Total de arquivos adicionados ao FormData: ${filesAdded}`)
      } else {
        console.error('❌ window.__onboarding_documents não encontrado!')
      }

      // Enviar para API
      const response = await fetch('/api/onboarding/submit', {
        method: 'POST',
        body: formDataToSend,
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || errorData.error || 'Erro ao enviar formulário')
      }

      const result = await response.json()

      // Limpar storage
      onboardingStorage.clear()
      
      // Limpar documentos do window
      if (typeof window !== 'undefined') {
        delete (window as any).__onboarding_documents
      }

      // Mostrar mensagem de sucesso
      setError(null)
      alert('✅ Cadastro enviado com sucesso! Entraremos em contato em breve.')
      
      // Redirecionar para home após 2 segundos
      setTimeout(() => {
        router.push('/?cadastro=sucesso')
      }, 2000)
    } catch (err) {
      console.error('Erro ao enviar formulário:', err)
      setError(
        err instanceof Error
          ? err.message
          : 'Erro ao enviar formulário. Por favor, tente novamente.'
      )
      setSubmitting(false)
    }
  }

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return `${bytes} B`
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
  }

  const getDocumentCount = (): number => {
    if (typeof window === 'undefined') return 0
    const documents = (window as any).__onboarding_documents
    if (!documents) return 0
    return Object.values(documents).filter((file) => file instanceof File).length
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-navy mb-2">Revisão e Envio</h2>
        <p className="text-gray">Revise seus dados antes de enviar o cadastro</p>
      </div>

      {/* Summary */}
      <div className="space-y-6">
        {/* Account Summary */}
        {data?.account && (
          <div className="border border-gray-lighter rounded-lg p-6">
            <h3 className="text-lg font-semibold text-navy mb-4">Conta</h3>
            <div className="space-y-2 text-gray">
              <p>
                <strong>Email:</strong> {data.account.email}
              </p>
              <p>
                <strong>Telefone:</strong> {data.account.phone}
              </p>
            </div>
          </div>
        )}

        {/* Personal Data Summary */}
        {data?.personalData && (
          <div className="border border-gray-lighter rounded-lg p-6">
            <h3 className="text-lg font-semibold text-navy mb-4">
              {data.personalData.accountType === 'PF' ? 'Dados Pessoais' : 'Dados da Empresa'}
            </h3>
            <div className="space-y-2 text-gray">
              {data.personalData.accountType === 'PF' ? (
                <>
                  <p>
                    <strong>Nome:</strong> {data.personalData.fullName}
                  </p>
                  <p>
                    <strong>CPF:</strong> {data.personalData.cpf}
                  </p>
                  <p>
                    <strong>Data de Nascimento:</strong> {data.personalData.birthDate}
                  </p>
                  {data.personalData.isForeigner && (
                    <p className="text-sm text-gray">Estrangeiro</p>
                  )}
                </>
              ) : (
                <>
                  <p>
                    <strong>Razão Social:</strong> {data.personalData.companyName}
                  </p>
                  <p>
                    <strong>Nome Fantasia:</strong> {data.personalData.tradeName}
                  </p>
                  <p>
                    <strong>CNPJ:</strong> {data.personalData.cnpj}
                  </p>
                  <p>
                    <strong>Administrador:</strong> {data.personalData.majorityAdminName}
                  </p>
                </>
              )}
            </div>
          </div>
        )}

        {/* Address Summary */}
        {data?.address && (
          <div className="border border-gray-lighter rounded-lg p-6">
            <h3 className="text-lg font-semibold text-navy mb-4">Endereço</h3>
            <div className="space-y-2 text-gray">
              {data.address.isForeign ? (
                <>
                  <p>
                    <strong>Logradouro:</strong> {data.address.street}, {data.address.number}
                  </p>
                  <p>
                    <strong>Cidade:</strong> {data.address.city}, {data.address.state}
                  </p>
                  <p>
                    <strong>CEP:</strong> {data.address.zipCode}
                  </p>
                </>
              ) : (
                <>
                  <p>
                    <strong>CEP:</strong> {data.address.cep}
                  </p>
                  <p>
                    <strong>Logradouro:</strong> {data.address.street}, {data.address.number}
                  </p>
                  <p>
                    <strong>Bairro:</strong> {data.address.district}
                  </p>
                  <p>
                    <strong>Cidade:</strong> {data.address.city}, {data.address.state}
                  </p>
                </>
              )}
            </div>
          </div>
        )}

        {/* Documents Summary */}
        {getDocumentCount() > 0 && (
          <div className="border border-gray-lighter rounded-lg p-6">
            <h3 className="text-lg font-semibold text-navy mb-4">
              Documentos ({getDocumentCount()} arquivo(s))
            </h3>
            <div className="space-y-2 text-sm text-gray">
              {typeof window !== 'undefined' && (window as any).__onboarding_documents && 
                Object.entries((window as any).__onboarding_documents).map(([key, file]: [string, any]) => {
                  if (!(file instanceof File)) return null
                  return (
                    <div key={key} className="flex items-center justify-between">
                      <span className="capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                      <span>{formatFileSize(file.size)}</span>
                    </div>
                  )
                })
              }
            </div>
          </div>
        )}
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red/10 border border-red rounded-lg p-4">
          <p className="text-red font-medium mb-2">Erro ao enviar:</p>
          <p className="text-sm text-red">{error}</p>
        </div>
      )}

      {/* Submit Buttons */}
      <div className="flex gap-4 pt-4">
        <button
          type="button"
          onClick={onBack}
          disabled={submitting}
          className={`flex-1 px-6 py-3 rounded-lg font-medium transition-colors ${
            submitting
              ? 'bg-gray-lighter text-gray cursor-not-allowed'
              : 'bg-gray text-white hover:bg-gray-dark'
          }`}
        >
          Voltar
        </button>
        <button
          type="button"
          onClick={handleSubmit}
          disabled={submitting}
          className={`flex-1 px-6 py-3 rounded-lg font-medium transition-colors shadow-red ${
            submitting
              ? 'bg-gray text-white cursor-wait'
              : 'bg-red text-white hover:bg-red-dark'
          }`}
        >
          {submitting ? 'Enviando...' : 'Enviar Cadastro'}
        </button>
      </div>
    </div>
  )
}
