<script setup lang="ts">
import { z } from 'zod'
import type { FormSubmitEvent } from '@nuxt/ui'

definePageMeta({
  layout: 'auth',
  authWide: true
})

const toast = useToast()
const { draft } = useOnboardingState()

const businessTypes = [
  'Sales Professional',
  'Barber',
  'Beautician',
  'Real Estate',
  'Independent Consultant',
  'Others'
]

const countryCodes = [
  { label: 'US +1', value: '+1' },
  { label: 'UK +44', value: '+44' },
  { label: 'DE +49', value: '+49' },
  { label: 'AU +61', value: '+61' },
  { label: 'CA +1', value: '+1-CA' }
]

const schema = z.object({
  businessType: z.string().min(1, 'Select your business type.'),
  profession: z.string().trim().min(2, 'Please describe your profession.'),
  city: z.string().trim().min(2, 'Please enter your city.'),
  fullAddress: z.string().trim().min(4, 'Please enter your address.'),
  countryCode: z.string().min(1),
  phone: z.string().trim().min(6, 'Enter a valid phone number.')
})

type ProfileFormState = z.output<typeof schema>

const state = reactive<ProfileFormState>({
  businessType: draft.value.businessType || 'Others',
  profession: draft.value.profession,
  city: draft.value.city,
  fullAddress: draft.value.fullAddress,
  countryCode: draft.value.countryCode || '+1',
  phone: draft.value.phone
})

const submitting = ref(false)

async function onSubmit(event: FormSubmitEvent<ProfileFormState>) {
  if (submitting.value) return
  submitting.value = true

  try {
    draft.value.businessType = event.data.businessType
    draft.value.profession = event.data.profession
    draft.value.city = event.data.city
    draft.value.fullAddress = event.data.fullAddress
    draft.value.countryCode = event.data.countryCode
    draft.value.phone = event.data.phone

    toast.add({
      title: 'Profile saved',
      description: 'Next, upload an optional profile picture.',
      icon: 'i-lucide-check-circle-2',
      color: 'success'
    })

    await navigateTo('/onboarding/photo')
  } finally {
    submitting.value = false
  }
}

async function handleSkip() {
  await navigateTo('/onboarding/photo')
}
</script>

<template>
  <div>
    <OnboardingStepper :current-step="0" />

    <div class="mb-6">
      <h1 class="text-2xl font-bold tracking-tight text-ink">
        Set Up Your Profile
      </h1>
      <p class="mt-1.5 text-sm text-muted">
        Tell us about your work so GoalShare can personalize your workspace.
      </p>
    </div>

    <UForm
      :schema="schema"
      :state="state"
      :validate-on="['blur', 'change']"
      class="grid grid-cols-1 gap-4 md:grid-cols-2"
      @submit="onSubmit"
    >
      <UFormField label="Business Type" name="businessType" required>
        <USelect
          id="profile-business-type"
          v-model="state.businessType"
          :items="businessTypes"
          placeholder="Select business type"
          class="w-full"
        />
      </UFormField>

      <UFormField label="Describe Profession" name="profession" required>
        <UInput
          id="profile-profession"
          v-model="state.profession"
          name="profession"
          type="text"
          placeholder="Describe your profession"
          autocomplete="organization-title"
          enterkeyhint="next"
          class="w-full"
        />
      </UFormField>

      <UFormField label="City" name="city" required>
        <UInput
          id="profile-city"
          v-model="state.city"
          name="city"
          type="text"
          placeholder="City"
          autocomplete="address-level2"
          enterkeyhint="next"
          class="w-full"
        />
      </UFormField>

      <UFormField label="Phone" name="phone" required>
        <div class="flex items-center gap-2">
          <USelect
            id="profile-country-code"
            v-model="state.countryCode"
            :items="countryCodes"
            value-key="value"
            label-key="label"
            aria-label="Country calling code"
            class="w-28 shrink-0"
          />
          <UInput
            id="profile-phone"
            v-model="state.phone"
            name="phone"
            type="tel"
            inputmode="tel"
            placeholder="555 019 2834"
            autocomplete="tel-national"
            enterkeyhint="next"
            class="min-w-0 flex-1"
          />
        </div>
      </UFormField>

      <UFormField label="Full Address" name="fullAddress" required class="md:col-span-2">
        <UInput
          id="profile-address"
          v-model="state.fullAddress"
          name="fullAddress"
          type="text"
          placeholder="Street address"
          autocomplete="street-address"
          enterkeyhint="done"
          class="w-full"
        />
      </UFormField>

      <div class="mt-2 flex flex-col gap-2.5 md:col-span-2">
        <UButton
          type="submit"
          label="Continue"
          color="primary"
          block
          :loading="submitting"
          class="h-11"
        />
        <UButton
          type="button"
          label="Skip"
          variant="ghost"
          color="neutral"
          block
          :disabled="submitting"
          class="h-10 text-muted hover:text-ink"
          @click="handleSkip"
        />
      </div>
    </UForm>
  </div>
</template>
