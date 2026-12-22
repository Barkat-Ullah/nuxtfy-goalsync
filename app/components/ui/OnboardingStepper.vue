<script setup lang="ts">
import type { StepperItem } from '@nuxt/ui'

const props = defineProps<{
  currentStep: 0 | 1 | 2
}>()

const items: StepperItem[] = [
  {
    title: 'Profile',
    description: 'Business details',
    icon: 'i-lucide-user-round',
    to: '/onboarding/profile'
  },
  {
    title: 'Photo',
    description: 'Profile picture',
    icon: 'i-lucide-camera',
    to: '/onboarding/photo'
  },
  {
    title: 'Plan',
    description: 'Free 90-day trial',
    icon: 'i-lucide-sparkles',
    to: '/onboarding/subscription'
  }
]

const activeStep = computed({
  get: () => props.currentStep,
  set: (index: string | number | undefined) => {
    const numeric = typeof index === 'number' ? index : Number(index)
    const target = items[numeric]
    if (target?.to && numeric !== props.currentStep) {
      navigateTo(target.to)
    }
  }
})
</script>

<template>
  <nav aria-label="Onboarding progress" class="mb-6">
    <UStepper
      v-model="activeStep"
      :items="items"
      :linear="false"
      size="sm"
      color="primary"
      class="w-full"
    />
  </nav>
</template>
