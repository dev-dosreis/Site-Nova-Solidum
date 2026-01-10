const STORAGE_KEY = 'nova_solidum_onboarding'

export interface OnboardingData {
  step: number
  accountType?: 'PF' | 'PJ'
  account?: Record<string, any>
  personalData?: Record<string, any>
  address?: Record<string, any>
  documents?: Record<string, any>
}

export const onboardingStorage = {
  get(): OnboardingData | null {
    if (typeof window === 'undefined') return null
    
    try {
      const data = localStorage.getItem(STORAGE_KEY)
      return data ? JSON.parse(data) : null
    } catch (error) {
      console.error('Error reading onboarding data from storage:', error)
      return null
    }
  },

  save(data: Partial<OnboardingData>): void {
    if (typeof window === 'undefined') return
    
    try {
      const current = this.get() || { step: 1 }
      const updated = { ...current, ...data }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
    } catch (error) {
      console.error('Error saving onboarding data to storage:', error)
    }
  },

  clear(): void {
    if (typeof window === 'undefined') return
    
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch (error) {
      console.error('Error clearing onboarding data from storage:', error)
    }
  },
}
