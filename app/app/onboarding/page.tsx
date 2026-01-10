'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Stepper from '@/components/onboarding/Stepper'
import AccountStep from '@/components/onboarding/steps/AccountStep'
import PersonalDataStep from '@/components/onboarding/steps/PersonalDataStep'
import AddressStep from '@/components/onboarding/steps/AddressStep'
import DocumentsStep from '@/components/onboarding/steps/DocumentsStep'
import ReviewStep from '@/components/onboarding/steps/ReviewStep'
import { onboardingStorage } from '@/lib/onboarding/storage'

export default function OnboardingPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)

  useEffect(() => {
    const data = onboardingStorage.get()
    if (data && data.step) {
      setCurrentStep(data.step)
    }
  }, [])

  const handleStepChange = (step: number) => {
    setCurrentStep(step)
    onboardingStorage.save({ step })
  }

  const handleComplete = async () => {
    // Submit will be handled by ReviewStep
    router.push('/app/dashboard')
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <AccountStep onNext={() => handleStepChange(2)} />
      case 2:
        return <PersonalDataStep onNext={() => handleStepChange(3)} onBack={() => handleStepChange(1)} />
      case 3:
        return <AddressStep onNext={() => handleStepChange(4)} onBack={() => handleStepChange(2)} />
      case 4:
        return <DocumentsStep onNext={() => handleStepChange(5)} onBack={() => handleStepChange(3)} />
      case 5:
        return <ReviewStep onComplete={handleComplete} onBack={() => handleStepChange(4)} />
      default:
        return <AccountStep onNext={() => handleStepChange(2)} />
    }
  }

  return (
    <Stepper
      currentStep={currentStep}
      onStepChange={handleStepChange}
      onComplete={handleComplete}
    >
      {renderStep()}
    </Stepper>
  )
}
