'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  personalDataPFSchema,
  personalDataPJSchema,
  PersonalDataPF,
  PersonalDataPJ,
} from '@/lib/onboarding/schema'
import { onboardingStorage } from '@/lib/onboarding/storage'
import { formatCPF, validateCPF } from '@/lib/validations/cpf'
import { formatCNPJ, validateCNPJ } from '@/lib/validations/cnpj'

interface PersonalDataStepProps {
  onNext: () => void
  onBack: () => void
}

export default function PersonalDataStep({ onNext, onBack }: PersonalDataStepProps) {
  const [accountType, setAccountType] = useState<'PF' | 'PJ'>('PF')
  const [isForeigner, setIsForeigner] = useState(false)
  const [pepStatus, setPepStatus] = useState(false)
  const storedData = onboardingStorage.get()

  const pfForm = useForm<PersonalDataPF>({
    resolver: zodResolver(personalDataPFSchema),
    defaultValues: storedData?.personalData || { accountType: 'PF' },
  })

  const pjForm = useForm<PersonalDataPJ>({
    resolver: zodResolver(personalDataPJSchema),
    defaultValues: storedData?.personalData || { accountType: 'PJ' },
  })

  const handlePFSubmit = (data: PersonalDataPF) => {
    onboardingStorage.save({ personalData: { ...data, isForeigner }, step: 2 })
    onNext()
  }

  const handlePJSubmit = (data: PersonalDataPJ) => {
    onboardingStorage.save({ personalData: data, step: 2 })
    onNext()
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-navy mb-2">Dados Pessoais</h2>
        <p className="text-gray">Selecione o tipo de cadastro</p>
      </div>

      {/* Account Type Selection */}
      <div className="flex gap-4 mb-6">
        <button
          type="button"
          onClick={() => setAccountType('PF')}
          className={`flex-1 px-6 py-3 rounded-lg font-medium transition-colors ${
            accountType === 'PF'
              ? 'bg-red text-white shadow-red'
              : 'bg-gray-lighter text-navy hover:bg-gray-light'
          }`}
        >
          Pessoa Física (PF)
        </button>
        <button
          type="button"
          onClick={() => setAccountType('PJ')}
          className={`flex-1 px-6 py-3 rounded-lg font-medium transition-colors ${
            accountType === 'PJ'
              ? 'bg-red text-white shadow-red'
              : 'bg-gray-lighter text-navy hover:bg-gray-light'
          }`}
        >
          Pessoa Jurídica (PJ)
        </button>
      </div>

      {/* PF Form */}
      {accountType === 'PF' && (
        <form onSubmit={pfForm.handleSubmit(handlePFSubmit)} className="space-y-6">
          <div>
            <label htmlFor="fullName" className="block text-sm font-medium text-navy mb-2">
              Nome Completo *
            </label>
            <input
              {...pfForm.register('fullName')}
              type="text"
              id="fullName"
              className="w-full px-4 py-3 border border-gray-lighter rounded-lg focus:ring-2 focus:ring-red focus:border-red transition-colors"
            />
            {pfForm.formState.errors.fullName && (
              <p className="mt-1 text-sm text-red">
                {pfForm.formState.errors.fullName.message}
              </p>
            )}
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="cpf" className="block text-sm font-medium text-navy mb-2">
                CPF *
              </label>
              <input
                {...pfForm.register('cpf', {
                  onChange: (e) => {
                    e.target.value = formatCPF(e.target.value)
                  },
                })}
                type="text"
                id="cpf"
                maxLength={14}
                className="w-full px-4 py-3 border border-gray-lighter rounded-lg focus:ring-2 focus:ring-red focus:border-red transition-colors"
                placeholder="000.000.000-00"
              />
              {pfForm.formState.errors.cpf && (
                <p className="mt-1 text-sm text-red">
                  {pfForm.formState.errors.cpf.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="birthDate" className="block text-sm font-medium text-navy mb-2">
                Data de Nascimento *
              </label>
              <input
                {...pfForm.register('birthDate')}
                type="date"
                id="birthDate"
                className="w-full px-4 py-3 border border-gray-lighter rounded-lg focus:ring-2 focus:ring-red focus:border-red transition-colors"
              />
              {pfForm.formState.errors.birthDate && (
                <p className="mt-1 text-sm text-red">
                  {pfForm.formState.errors.birthDate.message}
                </p>
              )}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="rg" className="block text-sm font-medium text-navy mb-2">
                RG
              </label>
              <input
                {...pfForm.register('rg')}
                type="text"
                id="rg"
                className="w-full px-4 py-3 border border-gray-lighter rounded-lg focus:ring-2 focus:ring-red focus:border-red transition-colors"
                placeholder="00.000.000-0"
              />
            </div>

            <div>
              <label htmlFor="cnh" className="block text-sm font-medium text-navy mb-2">
                CNH
              </label>
              <input
                {...pfForm.register('cnh')}
                type="text"
                id="cnh"
                className="w-full px-4 py-3 border border-gray-lighter rounded-lg focus:ring-2 focus:ring-red focus:border-red transition-colors"
                placeholder="00000000000"
              />
            </div>
          </div>

          <div className="space-y-3">
            <label className="flex items-center gap-3">
              <input
                {...pfForm.register('isForeigner')}
                type="checkbox"
                className="w-4 h-4 text-red border-gray-lighter rounded focus:ring-red"
                onChange={(e) => setIsForeigner(e.target.checked)}
              />
              <span className="text-sm text-gray">Sou estrangeiro</span>
            </label>

            <label className="flex items-center gap-3">
              <input
                {...pfForm.register('pepStatus')}
                type="checkbox"
                className="w-4 h-4 text-red border-gray-lighter rounded focus:ring-red"
                onChange={(e) => setPepStatus(e.target.checked)}
              />
              <span className="text-sm text-gray">
                Sou Pessoa Exposta Politicamente (PEP)
              </span>
            </label>
          </div>

          {pepStatus && (
            <div>
              <label htmlFor="pepPosition" className="block text-sm font-medium text-navy mb-2">
                Cargo/Função
              </label>
              <input
                {...pfForm.register('pepPosition')}
                type="text"
                id="pepPosition"
                className="w-full px-4 py-3 border border-gray-lighter rounded-lg focus:ring-2 focus:ring-red focus:border-red transition-colors"
                placeholder="Ex: Deputado, Prefeito, etc."
              />
            </div>
          )}

          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={onBack}
              className="flex-1 px-6 py-3 bg-gray text-white rounded-lg hover:bg-gray-dark transition-colors font-medium"
            >
              Voltar
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-red text-white rounded-lg hover:bg-red-dark transition-colors font-medium shadow-red"
            >
              Próximo
            </button>
          </div>
        </form>
      )}

      {/* PJ Form */}
      {accountType === 'PJ' && (
        <form onSubmit={pjForm.handleSubmit(handlePJSubmit)} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="companyName" className="block text-sm font-medium text-navy mb-2">
                Razão Social *
              </label>
              <input
                {...pjForm.register('companyName')}
                type="text"
                id="companyName"
                className="w-full px-4 py-3 border border-gray-lighter rounded-lg focus:ring-2 focus:ring-red focus:border-red transition-colors"
              />
              {pjForm.formState.errors.companyName && (
                <p className="mt-1 text-sm text-red">
                  {pjForm.formState.errors.companyName.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="tradeName" className="block text-sm font-medium text-navy mb-2">
                Nome Fantasia *
              </label>
              <input
                {...pjForm.register('tradeName')}
                type="text"
                id="tradeName"
                className="w-full px-4 py-3 border border-gray-lighter rounded-lg focus:ring-2 focus:ring-red focus:border-red transition-colors"
              />
              {pjForm.formState.errors.tradeName && (
                <p className="mt-1 text-sm text-red">
                  {pjForm.formState.errors.tradeName.message}
                </p>
              )}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="cnpj" className="block text-sm font-medium text-navy mb-2">
                CNPJ *
              </label>
              <input
                {...pjForm.register('cnpj', {
                  onChange: (e) => {
                    e.target.value = formatCNPJ(e.target.value)
                  },
                })}
                type="text"
                id="cnpj"
                maxLength={18}
                className="w-full px-4 py-3 border border-gray-lighter rounded-lg focus:ring-2 focus:ring-red focus:border-red transition-colors"
                placeholder="00.000.000/0000-00"
              />
              {pjForm.formState.errors.cnpj && (
                <p className="mt-1 text-sm text-red">
                  {pjForm.formState.errors.cnpj.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="foundationDate" className="block text-sm font-medium text-navy mb-2">
                Data de Fundação *
              </label>
              <input
                {...pjForm.register('foundationDate')}
                type="date"
                id="foundationDate"
                className="w-full px-4 py-3 border border-gray-lighter rounded-lg focus:ring-2 focus:ring-red focus:border-red transition-colors"
              />
              {pjForm.formState.errors.foundationDate && (
                <p className="mt-1 text-sm text-red">
                  {pjForm.formState.errors.foundationDate.message}
                </p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="mainCNAE" className="block text-sm font-medium text-navy mb-2">
              CNAE Principal *
            </label>
            <input
              {...pjForm.register('mainCNAE')}
              type="text"
              id="mainCNAE"
              className="w-full px-4 py-3 border border-gray-lighter rounded-lg focus:ring-2 focus:ring-red focus:border-red transition-colors"
              placeholder="0000-0/00"
            />
            {pjForm.formState.errors.mainCNAE && (
              <p className="mt-1 text-sm text-red">
                {pjForm.formState.errors.mainCNAE.message}
              </p>
            )}
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="companyEmail" className="block text-sm font-medium text-navy mb-2">
                Email da Empresa *
              </label>
              <input
                {...pjForm.register('companyEmail')}
                type="email"
                id="companyEmail"
                className="w-full px-4 py-3 border border-gray-lighter rounded-lg focus:ring-2 focus:ring-red focus:border-red transition-colors"
              />
              {pjForm.formState.errors.companyEmail && (
                <p className="mt-1 text-sm text-red">
                  {pjForm.formState.errors.companyEmail.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="companyPhone" className="block text-sm font-medium text-navy mb-2">
                Telefone da Empresa *
              </label>
              <input
                {...pjForm.register('companyPhone')}
                type="tel"
                id="companyPhone"
                className="w-full px-4 py-3 border border-gray-lighter rounded-lg focus:ring-2 focus:ring-red focus:border-red transition-colors"
                placeholder="+5511999999999"
              />
              {pjForm.formState.errors.companyPhone && (
                <p className="mt-1 text-sm text-red">
                  {pjForm.formState.errors.companyPhone.message}
                </p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="legalNature" className="block text-sm font-medium text-navy mb-2">
              Natureza Jurídica (Opcional)
            </label>
            <input
              {...pjForm.register('legalNature')}
              type="text"
              id="legalNature"
              className="w-full px-4 py-3 border border-gray-lighter rounded-lg focus:ring-2 focus:ring-red focus:border-red transition-colors"
              placeholder="Ex: Sociedade Limitada"
            />
          </div>

          <div className="border-t border-gray-lighter pt-6 mt-6">
            <h3 className="text-lg font-semibold text-navy mb-4">
              Administrador/Representante Legal
            </h3>

            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div>
                <label htmlFor="majorityAdminName" className="block text-sm font-medium text-navy mb-2">
                  Nome Completo *
                </label>
                <input
                  {...pjForm.register('majorityAdminName')}
                  type="text"
                  id="majorityAdminName"
                  className="w-full px-4 py-3 border border-gray-lighter rounded-lg focus:ring-2 focus:ring-red focus:border-red transition-colors"
                />
                {pjForm.formState.errors.majorityAdminName && (
                  <p className="mt-1 text-sm text-red">
                    {pjForm.formState.errors.majorityAdminName.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="majorityAdminCpf" className="block text-sm font-medium text-navy mb-2">
                  CPF *
                </label>
                <input
                  {...pjForm.register('majorityAdminCpf', {
                    onChange: (e) => {
                      e.target.value = formatCPF(e.target.value)
                    },
                  })}
                  type="text"
                  id="majorityAdminCpf"
                  maxLength={14}
                  className="w-full px-4 py-3 border border-gray-lighter rounded-lg focus:ring-2 focus:ring-red focus:border-red transition-colors"
                  placeholder="000.000.000-00"
                />
                {pjForm.formState.errors.majorityAdminCpf && (
                  <p className="mt-1 text-sm text-red">
                    {pjForm.formState.errors.majorityAdminCpf.message}
                  </p>
                )}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="majorityAdminEmail" className="block text-sm font-medium text-navy mb-2">
                  Email *
                </label>
                <input
                  {...pjForm.register('majorityAdminEmail')}
                  type="email"
                  id="majorityAdminEmail"
                  className="w-full px-4 py-3 border border-gray-lighter rounded-lg focus:ring-2 focus:ring-red focus:border-red transition-colors"
                />
                {pjForm.formState.errors.majorityAdminEmail && (
                  <p className="mt-1 text-sm text-red">
                    {pjForm.formState.errors.majorityAdminEmail.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="majorityAdminPhone" className="block text-sm font-medium text-navy mb-2">
                  Telefone *
                </label>
                <input
                  {...pjForm.register('majorityAdminPhone')}
                  type="tel"
                  id="majorityAdminPhone"
                  className="w-full px-4 py-3 border border-gray-lighter rounded-lg focus:ring-2 focus:ring-red focus:border-red transition-colors"
                  placeholder="+5511999999999"
                />
                {pjForm.formState.errors.majorityAdminPhone && (
                  <p className="mt-1 text-sm text-red">
                    {pjForm.formState.errors.majorityAdminPhone.message}
                  </p>
                )}
              </div>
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
              type="submit"
              className="flex-1 px-6 py-3 bg-red text-white rounded-lg hover:bg-red-dark transition-colors font-medium shadow-red"
            >
              Próximo
            </button>
          </div>
        </form>
      )}
    </div>
  )
}
