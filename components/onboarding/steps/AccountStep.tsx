'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { accountSchema, AccountData } from '@/lib/onboarding/schema'
import { onboardingStorage } from '@/lib/onboarding/storage'
import Link from 'next/link'

interface AccountStepProps {
  onNext: () => void
}

export default function AccountStep({ onNext }: AccountStepProps) {
  const [showPassword, setShowPassword] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AccountData>({
    resolver: zodResolver(accountSchema),
    defaultValues: onboardingStorage.get()?.account || {},
  })

  const onSubmit = (data: AccountData) => {
    onboardingStorage.save({ account: data, step: 1 })
    onNext()
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-navy mb-2">Criar Conta</h2>
        <p className="text-gray">
          Preencha seus dados para criar sua conta na Nova Solidum
        </p>
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-navy mb-2">
          Email *
        </label>
        <input
          {...register('email')}
          type="email"
          id="email"
          className="w-full px-4 py-3 border border-gray-lighter rounded-lg focus:ring-2 focus:ring-red focus:border-red transition-colors bg-white text-navy"
          placeholder="seu@email.com"
        />
        {errors.email && (
          <p className="mt-1 text-sm text-red">{errors.email.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-navy mb-2">
          Telefone *
        </label>
        <input
          {...register('phone')}
          type="tel"
          id="phone"
          className="w-full px-4 py-3 border border-gray-lighter rounded-lg focus:ring-2 focus:ring-red focus:border-red transition-colors bg-white text-navy"
          placeholder="+5511999999999"
        />
        <p className="mt-1 text-xs text-gray">Formato: +5511999999999</p>
        {errors.phone && (
          <p className="mt-1 text-sm text-red">{errors.phone.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="password" className="block text-sm font-medium text-navy mb-2">
          Senha *
        </label>
        <div className="relative">
          <input
            {...register('password')}
            type={showPassword ? 'text' : 'password'}
            id="password"
            className="w-full px-4 py-3 border border-gray-lighter rounded-lg focus:ring-2 focus:ring-red focus:border-red transition-colors bg-white text-navy"
            placeholder="Mínimo 8 caracteres, 1 maiúscula, 1 número"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray hover:text-navy"
          >
            {showPassword ? 'Ocultar' : 'Mostrar'}
          </button>
        </div>
        {errors.password && (
          <p className="mt-1 text-sm text-red">{errors.password.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="confirmPassword" className="block text-sm font-medium text-navy mb-2">
          Confirmar Senha *
        </label>
        <input
          {...register('confirmPassword')}
          type="password"
          id="confirmPassword"
          className="w-full px-4 py-3 border border-gray-lighter rounded-lg focus:ring-2 focus:ring-red focus:border-red transition-colors bg-white text-navy"
          placeholder="Digite a senha novamente"
        />
        {errors.confirmPassword && (
          <p className="mt-1 text-sm text-red">{errors.confirmPassword.message}</p>
        )}
      </div>

      <div className="flex items-start gap-3">
        <input
          {...register('acceptTerms')}
          type="checkbox"
          id="acceptTerms"
          className="mt-1 w-4 h-4 text-red border-gray-lighter rounded focus:ring-red"
        />
        <label htmlFor="acceptTerms" className="text-sm text-gray">
          Li e aceito os{' '}
          <Link href="/termos" className="text-red hover:underline" target="_blank">
            Termos de Uso
          </Link>{' '}
          e{' '}
          <Link href="/privacidade" className="text-red hover:underline" target="_blank">
            Política de Privacidade
          </Link>{' '}
          *
        </label>
      </div>
      {errors.acceptTerms && (
        <p className="text-sm text-red">{errors.acceptTerms.message}</p>
      )}

      <div className="pt-4">
        <button
          type="submit"
          className="w-full px-6 py-3 bg-red text-white rounded-lg hover:bg-red-dark transition-colors font-medium shadow-red"
        >
          Próximo
        </button>
      </div>
    </form>
  )
}
