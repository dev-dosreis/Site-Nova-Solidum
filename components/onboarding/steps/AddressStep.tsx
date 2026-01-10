'use client'

import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  addressBrazilSchema,
  addressForeignSchema,
  AddressBrazil,
  AddressForeign,
} from '@/lib/onboarding/schema'
import { onboardingStorage } from '@/lib/onboarding/storage'
import { formatCEP, fetchCEP } from '@/lib/validations/cep'

interface AddressStepProps {
  onNext: () => void
  onBack: () => void
}

export default function AddressStep({ onNext, onBack }: AddressStepProps) {
  const storedData = onboardingStorage.get()
  const isForeigner = storedData?.personalData?.isForeigner || false
  const accountType = storedData?.personalData?.accountType || 'PF'
  const [loadingCEP, setLoadingCEP] = useState(false)

  const brazilForm = useForm<AddressBrazil>({
    resolver: zodResolver(addressBrazilSchema),
    defaultValues: storedData?.address || {},
  })

  const foreignForm = useForm<AddressForeign>({
    resolver: zodResolver(addressForeignSchema),
    defaultValues: storedData?.address || {},
  })

  const handleBrazilSubmit = (data: AddressBrazil) => {
    onboardingStorage.save({ address: data, step: 3 })
    onNext()
  }

  const handleForeignSubmit = (data: AddressForeign) => {
    onboardingStorage.save({ address: { ...data, isForeign: true }, step: 3 })
    onNext()
  }

  const handleCEPChange = async (cep: string) => {
    const cleanCEP = cep.replace(/\D/g, '')
    if (cleanCEP.length === 8) {
      setLoadingCEP(true)
      const data = await fetchCEP(cleanCEP)
      if (data) {
        brazilForm.setValue('street', data.logradouro || '')
        brazilForm.setValue('district', data.bairro || '')
        brazilForm.setValue('city', data.localidade || '')
        brazilForm.setValue('state', data.uf || '')
      }
      setLoadingCEP(false)
    }
  }

  if (accountType === 'PJ' || !isForeigner) {
    return (
      <form onSubmit={brazilForm.handleSubmit(handleBrazilSubmit)} className="space-y-6">
        <div>
          <h2 className="text-3xl font-bold text-navy mb-2">Endereço</h2>
          <p className="text-gray">Preencha seu endereço {accountType === 'PJ' ? 'fiscal' : ''}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="cep" className="block text-sm font-medium text-navy mb-2">
              CEP *
            </label>
            <input
              {...brazilForm.register('cep', {
                onChange: (e) => {
                  e.target.value = formatCEP(e.target.value)
                  handleCEPChange(e.target.value)
                },
              })}
              type="text"
              id="cep"
              maxLength={9}
              className="w-full px-4 py-3 border border-gray-lighter rounded-lg focus:ring-2 focus:ring-red focus:border-red transition-colors"
              placeholder="00000-000"
            />
            {loadingCEP && (
              <p className="mt-1 text-xs text-gray">Buscando endereço...</p>
            )}
            {brazilForm.formState.errors.cep && (
              <p className="mt-1 text-sm text-red">
                {brazilForm.formState.errors.cep.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="street" className="block text-sm font-medium text-navy mb-2">
              Logradouro *
            </label>
            <input
              {...brazilForm.register('street')}
              type="text"
              id="street"
              className="w-full px-4 py-3 border border-gray-lighter rounded-lg focus:ring-2 focus:ring-red focus:border-red transition-colors"
              placeholder="Rua, Avenida, etc."
            />
            {brazilForm.formState.errors.street && (
              <p className="mt-1 text-sm text-red">
                {brazilForm.formState.errors.street.message}
              </p>
            )}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="number" className="block text-sm font-medium text-navy mb-2">
              Número *
            </label>
            <input
              {...brazilForm.register('number')}
              type="text"
              id="number"
              className="w-full px-4 py-3 border border-gray-lighter rounded-lg focus:ring-2 focus:ring-red focus:border-red transition-colors"
              placeholder="123"
            />
            {brazilForm.formState.errors.number && (
              <p className="mt-1 text-sm text-red">
                {brazilForm.formState.errors.number.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="complement" className="block text-sm font-medium text-navy mb-2">
              Complemento
            </label>
            <input
              {...brazilForm.register('complement')}
              type="text"
              id="complement"
              className="w-full px-4 py-3 border border-gray-lighter rounded-lg focus:ring-2 focus:ring-red focus:border-red transition-colors"
              placeholder="Apto, Bloco, etc."
            />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <label htmlFor="district" className="block text-sm font-medium text-navy mb-2">
              Bairro *
            </label>
            <input
              {...brazilForm.register('district')}
              type="text"
              id="district"
              className="w-full px-4 py-3 border border-gray-lighter rounded-lg focus:ring-2 focus:ring-red focus:border-red transition-colors"
            />
            {brazilForm.formState.errors.district && (
              <p className="mt-1 text-sm text-red">
                {brazilForm.formState.errors.district.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="city" className="block text-sm font-medium text-navy mb-2">
              Cidade *
            </label>
            <input
              {...brazilForm.register('city')}
              type="text"
              id="city"
              className="w-full px-4 py-3 border border-gray-lighter rounded-lg focus:ring-2 focus:ring-red focus:border-red transition-colors"
            />
            {brazilForm.formState.errors.city && (
              <p className="mt-1 text-sm text-red">
                {brazilForm.formState.errors.city.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="state" className="block text-sm font-medium text-navy mb-2">
              UF *
            </label>
            <input
              {...brazilForm.register('state')}
              type="text"
              id="state"
              maxLength={2}
              className="w-full px-4 py-3 border border-gray-lighter rounded-lg focus:ring-2 focus:ring-red focus:border-red transition-colors uppercase"
              placeholder="SP"
            />
            {brazilForm.formState.errors.state && (
              <p className="mt-1 text-sm text-red">
                {brazilForm.formState.errors.state.message}
              </p>
            )}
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
    )
  }

  // Foreign address form
  return (
    <form onSubmit={foreignForm.handleSubmit(handleForeignSubmit)} className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-navy mb-2">Endereço (Estrangeiro)</h2>
        <p className="text-gray">Preencha seu endereço no exterior</p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="foreignStreet" className="block text-sm font-medium text-navy mb-2">
            Logradouro / Rua *
          </label>
          <input
            {...foreignForm.register('street')}
            type="text"
            id="foreignStreet"
            className="w-full px-4 py-3 border border-gray-lighter rounded-lg focus:ring-2 focus:ring-red focus:border-red transition-colors"
            placeholder="Street, Avenue, etc."
          />
          {foreignForm.formState.errors.street && (
            <p className="mt-1 text-sm text-red">
              {foreignForm.formState.errors.street.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="foreignNumber" className="block text-sm font-medium text-navy mb-2">
            Número *
          </label>
          <input
            {...foreignForm.register('number')}
            type="text"
            id="foreignNumber"
            className="w-full px-4 py-3 border border-gray-lighter rounded-lg focus:ring-2 focus:ring-red focus:border-red transition-colors"
            placeholder="123"
          />
          {foreignForm.formState.errors.number && (
            <p className="mt-1 text-sm text-red">
              {foreignForm.formState.errors.number.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="foreignComplement" className="block text-sm font-medium text-navy mb-2">
            Complemento / Apartamento
          </label>
          <input
            {...foreignForm.register('complement')}
            type="text"
            id="foreignComplement"
            className="w-full px-4 py-3 border border-gray-lighter rounded-lg focus:ring-2 focus:ring-red focus:border-red transition-colors"
            placeholder="Apt, Suite, etc."
          />
        </div>

        <div>
          <label htmlFor="foreignDistrict" className="block text-sm font-medium text-navy mb-2">
            Bairro / Distrito
          </label>
          <input
            {...foreignForm.register('district')}
            type="text"
            id="foreignDistrict"
            className="w-full px-4 py-3 border border-gray-lighter rounded-lg focus:ring-2 focus:ring-red focus:border-red transition-colors"
            placeholder="District, Borough, etc."
          />
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div>
          <label htmlFor="foreignCity" className="block text-sm font-medium text-navy mb-2">
            Cidade *
          </label>
          <input
            {...foreignForm.register('city')}
            type="text"
            id="foreignCity"
            className="w-full px-4 py-3 border border-gray-lighter rounded-lg focus:ring-2 focus:ring-red focus:border-red transition-colors"
            placeholder="City"
          />
          {foreignForm.formState.errors.city && (
            <p className="mt-1 text-sm text-red">
              {foreignForm.formState.errors.city.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="foreignState" className="block text-sm font-medium text-navy mb-2">
            Estado / Província *
          </label>
          <input
            {...foreignForm.register('state')}
            type="text"
            id="foreignState"
            className="w-full px-4 py-3 border border-gray-lighter rounded-lg focus:ring-2 focus:ring-red focus:border-red transition-colors"
            placeholder="State, Province, etc."
          />
          {foreignForm.formState.errors.state && (
            <p className="mt-1 text-sm text-red">
              {foreignForm.formState.errors.state.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="foreignZipCode" className="block text-sm font-medium text-navy mb-2">
            CEP / Código Postal *
          </label>
          <input
            {...foreignForm.register('zipCode')}
            type="text"
            id="foreignZipCode"
            className="w-full px-4 py-3 border border-gray-lighter rounded-lg focus:ring-2 focus:ring-red focus:border-red transition-colors"
            placeholder="ZIP Code, Postal Code"
          />
          {foreignForm.formState.errors.zipCode && (
            <p className="mt-1 text-sm text-red">
              {foreignForm.formState.errors.zipCode.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="foreignCountry" className="block text-sm font-medium text-navy mb-2">
          País
        </label>
        <input
          {...foreignForm.register('country')}
          type="text"
          id="foreignCountry"
          className="w-full px-4 py-3 border border-gray-lighter rounded-lg focus:ring-2 focus:ring-red focus:border-red transition-colors"
          placeholder="Country"
        />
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
  )
}
