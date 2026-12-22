import type { SubscriptionPlan } from '#shared/types/subscription'

export interface OnboardingDraft {
  businessType: string
  profession: string
  city: string
  fullAddress: string
  countryCode: string
  phone: string
  photoName: string | null
  photoPreviewUrl: string | null
  selectedPlanId: SubscriptionPlan['id']
}

export function useOnboardingState() {
  const draft = useState<OnboardingDraft>('goalshare:onboarding-draft', () => ({
    businessType: 'Sales Professional',
    profession: '',
    city: '',
    fullAddress: '',
    countryCode: '+1',
    phone: '',
    photoName: null,
    photoPreviewUrl: null,
    selectedPlanId: 'trial'
  }))

  function resetDraft() {
    draft.value = {
      businessType: 'Sales Professional',
      profession: '',
      city: '',
      fullAddress: '',
      countryCode: '+1',
      phone: '',
      photoName: null,
      photoPreviewUrl: null,
      selectedPlanId: 'trial'
    }
  }

  return {
    draft,
    resetDraft
  }
}
