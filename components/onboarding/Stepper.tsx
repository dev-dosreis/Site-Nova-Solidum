'use client'

import { useState, useEffect } from 'react'
import { onboardingStorage, OnboardingData } from '@/lib/onboarding/storage'

interface StepperProps {
  children: React.ReactNode
  currentStep: number
  onStepChange: (step: number) => void
  onComplete: () => void
}

const steps = [
  { number: 1, label: 'Conta', key: 'account' },
  { number: 2, label: 'Dados', key: 'data' },
  { number: 3, label: 'Endereço', key: 'address' },
  { number: 4, label: 'Documentos', key: 'documents' },
  { number: 5, label: 'Revisão', key: 'review' },
]

export default function Stepper({
  children,
  currentStep,
  onStepChange,
  onComplete,
}: StepperProps) {
  const [completedSteps, setCompletedSteps] = useState<number[]>([])

  useEffect(() => {
    const data = onboardingStorage.get()
    if (data) {
      setCompletedSteps(
        steps
          .filter((_, index) => index + 1 < currentStep)
          .map((s) => s.number)
      )
    }
  }, [currentStep])


  return (
    <div className="min-h-screen bg-gray-lighter py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Stepper Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {steps.map((step, index) => (
              <div key={step.number} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  {/* Step Circle */}
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center font-bold transition-all ${
                      currentStep === step.number
                        ? 'bg-red text-white'
                        : completedSteps.includes(step.number)
                        ? 'bg-green-500 text-white'
                        : 'bg-gray text-white'
                    }`}
                  >
                    {completedSteps.includes(step.number) ? (
                      <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    ) : (
                      step.number
                    )}
                  </div>
                  {/* Step Label */}
                  <span
                    className={`mt-2 text-sm font-medium ${
                      currentStep === step.number ? 'text-red' : 'text-gray'
                    }`}
                  >
                    {step.label}
                  </span>
                </div>
                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div
                    className={`h-1 flex-1 mx-2 ${
                      completedSteps.includes(step.number)
                        ? 'bg-green-500'
                        : 'bg-gray-lighter'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          {children}
        </div>

        {/* Progress Indicator */}
        <div className="text-center text-gray text-sm">
          Passo {currentStep} de {steps.length}
        </div>
      </div>
    </div>
  )
}
