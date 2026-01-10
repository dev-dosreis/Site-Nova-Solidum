'use client'

import { useState, useEffect } from 'react'
import { onboardingStorage } from '@/lib/onboarding/storage'
import FileUpload from '@/components/onboarding/FileUpload'

// Declarar o tipo global para os documentos
declare global {
  interface Window {
    __onboarding_documents?: Record<string, File | null>
  }
}

interface DocumentsStepProps {
  onNext: () => void
  onBack: () => void
}

export default function DocumentsStep({ onNext, onBack }: DocumentsStepProps) {
  const storedData = onboardingStorage.get()
  const accountType = storedData?.personalData?.accountType || 'PF'

  // Inicializar documentos do window se existirem
  const [documents, setDocuments] = useState<Record<string, File | null>>(() => {
    if (typeof window !== 'undefined' && window.__onboarding_documents) {
      return window.__onboarding_documents
    }
    return {
      documentFront: null,
      documentBack: null,
      selfie: null,
      proofOfAddress: null,
      // PJ documents
      articlesOfAssociation: null,
      cnpjCard: null,
      adminIdFront: null,
      adminIdBack: null,
      companyProofOfAddress: null,
    }
  })

  // Inicializar window.__onboarding_documents se não existir
  useEffect(() => {
    if (typeof window !== 'undefined' && !window.__onboarding_documents) {
      window.__onboarding_documents = documents
    }
  }, [])

  const handleFileChange = (name: string) => (file: File | null) => {
    setDocuments((prev) => {
      const updated = { ...prev, [name]: file }
      
      // Salvar no window para persistir entre steps
      if (typeof window !== 'undefined') {
        window.__onboarding_documents = updated
        console.log('📎 Documentos salvos no window:', Object.keys(updated).filter(k => updated[k]))
      }
      
      // Salvar metadados dos arquivos (não os arquivos em si)
      const fileMetadata = Object.entries(updated).reduce((acc, [key, f]) => {
        if (f instanceof File) {
          acc[key] = { name: f.name, size: f.size, type: f.type }
        }
        return acc
      }, {} as Record<string, any>)
      onboardingStorage.save({ documentsMetadata: fileMetadata, step: 4 })
      
      return updated
    })
  }

  const handleNext = () => {
    // Garantir que os documentos estão salvos no window
    if (typeof window !== 'undefined') {
      window.__onboarding_documents = documents
      console.log('✅ Documentos salvos antes de avançar:', {
        total: Object.keys(documents).filter(k => documents[k]).length,
        files: Object.keys(documents).filter(k => documents[k]),
      })
    }
    
    // Validar documentos obrigatórios
    if (accountType === 'PF') {
      if (!documents.documentFront || !documents.documentBack) {
        alert('Por favor, envie os documentos obrigatórios (RG/CNH - Frente e Verso)')
        return
      }
    } else {
      if (!documents.adminIdFront || !documents.adminIdBack) {
        alert(
          'Por favor, envie os documentos obrigatórios do administrador (RG/CNH - Frente e Verso)'
        )
        return
      }
    }

    // Salvar documentos no sessionStorage temporariamente (não podem ir para localStorage)
    if (typeof window !== 'undefined') {
      const documentsToStore = Object.entries(documents).reduce((acc, [key, file]) => {
        if (file instanceof File) {
          // Criar referência temporária
          acc[key] = file
        }
        return acc
      }, {} as Record<string, File>)
      
      // Guardar em window para transferir entre steps
      ;(window as any).__onboarding_documents = documentsToStore
    }
    
    onNext()
  }

  if (accountType === 'PF') {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-3xl font-bold text-navy mb-2">Documentos (Upload)</h2>
          <p className="text-gray">Faça upload dos documentos necessários</p>
        </div>

        <div className="space-y-6">
          <FileUpload
            label="RG/CNH - Frente"
            name="documentFront"
            required
            accept="image/jpeg,image/png,application/pdf"
            value={documents.documentFront || undefined}
            onChange={handleFileChange('documentFront')}
          />

          <FileUpload
            label="RG/CNH - Verso"
            name="documentBack"
            required
            accept="image/jpeg,image/png,application/pdf"
            value={documents.documentBack || undefined}
            onChange={handleFileChange('documentBack')}
          />

          <FileUpload
            label="Selfie (Opcional)"
            name="selfie"
            accept="image/jpeg,image/png"
            value={documents.selfie || undefined}
            onChange={handleFileChange('selfie')}
          />

          <FileUpload
            label="Comprovante de Endereço"
            name="proofOfAddress"
            accept="image/jpeg,image/png,application/pdf"
            value={documents.proofOfAddress || undefined}
            onChange={handleFileChange('proofOfAddress')}
          />
        </div>

        <div className="border-t border-gray-lighter pt-6 mt-6">
          <div className="bg-gray-lighter rounded-lg p-4">
            <h3 className="font-semibold text-navy mb-2">
              Integração de Assinatura Digital (Enterprise)
            </h3>
            <p className="text-sm text-gray mb-3">
              Para empresas que precisam de assinatura digital certificada, entre em
              contato com nosso suporte.
            </p>
            <a
              href="https://wa.me/5511914998141"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-red hover:underline font-medium"
            >
              Falar com suporte →
            </a>
          </div>
        </div>

        <div className="flex gap-4 pt-4">
          <button
            type="button"
            onClick={onBack}
            className="flex-1 px-6 py-3 bg-gray text-white rounded-lg hover:bg-gray-dark transition-colors font-medium"
          >
            Voltar
          </button>
          <button
            type="button"
            onClick={handleNext}
            className="flex-1 px-6 py-3 bg-red text-white rounded-lg hover:bg-red-dark transition-colors font-medium shadow-red"
          >
            Próximo
          </button>
        </div>
      </div>
    )
  }

  // PJ Form
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-navy mb-2">
          Documentos da Empresa (Upload)
        </h2>
        <p className="text-gray">Faça upload dos documentos necessários</p>
      </div>

      <div className="space-y-6">
        <FileUpload
          label="Contrato Social/Alterações"
          name="articlesOfAssociation"
          accept="application/pdf"
          value={documents.articlesOfAssociation || undefined}
          onChange={handleFileChange('articlesOfAssociation')}
        />

        <FileUpload
          label="Comprovante CNPJ"
          name="cnpjCard"
          accept="image/jpeg,image/png,application/pdf"
          value={documents.cnpjCard || undefined}
          onChange={handleFileChange('cnpjCard')}
        />

        <FileUpload
          label="RG/CNH Administrador - Frente"
          name="adminIdFront"
          required
          accept="image/jpeg,image/png,application/pdf"
          value={documents.adminIdFront || undefined}
          onChange={handleFileChange('adminIdFront')}
        />

        <FileUpload
          label="RG/CNH Administrador - Verso"
          name="adminIdBack"
          required
          accept="image/jpeg,image/png,application/pdf"
          value={documents.adminIdBack || undefined}
          onChange={handleFileChange('adminIdBack')}
        />

        <FileUpload
          label="Comprovante de Endereço da Empresa"
          name="companyProofOfAddress"
          accept="image/jpeg,image/png,application/pdf"
          value={documents.companyProofOfAddress || undefined}
          onChange={handleFileChange('companyProofOfAddress')}
        />
      </div>

      <div className="border-t border-gray-lighter pt-6 mt-6">
        <div className="bg-gray-lighter rounded-lg p-4">
          <h3 className="font-semibold text-navy mb-2">
            Integração de Assinatura Digital (Enterprise)
          </h3>
          <p className="text-sm text-gray mb-3">
            Para empresas que precisam de assinatura digital certificada (e-CNPJ), entre
            em contato com nosso suporte.
          </p>
          <a
            href="https://wa.me/5511914998141"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-red hover:underline font-medium"
          >
            Falar com suporte →
          </a>
        </div>
      </div>

      <div className="flex gap-4 pt-4">
        <button
          type="button"
          onClick={onBack}
          className="flex-1 px-6 py-3 bg-gray text-white rounded-lg hover:bg-gray-dark transition-colors font-medium"
        >
          Voltar
        </button>
        <button
          type="button"
          onClick={handleNext}
          className="flex-1 px-6 py-3 bg-red text-white rounded-lg hover:bg-red-dark transition-colors font-medium shadow-red"
        >
          Próximo
        </button>
      </div>
    </div>
  )
}
