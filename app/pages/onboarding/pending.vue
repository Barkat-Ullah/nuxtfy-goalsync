<script setup lang="ts">
definePageMeta({
  layout: 'auth',
  authCentered: true
})

const { draft } = useOnboardingState()
const { switchPersona, logout, switching } = useAuth()

const selectedPlanName = computed(() => {
  if (draft.value.selectedPlanId === 'monthly') return 'Monthly Plan ($9.99/month)'
  if (draft.value.selectedPlanId === 'yearly') return 'Yearly Plan ($99/year)'
  return '3-Months Free Trial (Free)'
})
</script>

<template>
  <AuthStatusCard
    image-src="/images/wait.png"
    image-alt="Hourglass representing pending account approval"
    title="Waiting for Approval"
    description="We've received your request! Our team is reviewing it carefully — you'll be notified once it's approved."
  >
    <template #details>
      <dl class="divide-y divide-border rounded-xl border border-border bg-surface/80 text-sm">
        <div class="flex items-center justify-between gap-4 px-4 py-3">
          <dt class="text-muted">
            Business Type
          </dt>
          <dd class="font-medium text-ink">
            {{ draft.businessType || 'Not provided' }}
          </dd>
        </div>
        <div class="flex items-center justify-between gap-4 px-4 py-3">
          <dt class="text-muted">
            Selected Plan
          </dt>
          <dd class="font-medium text-ink">
            {{ selectedPlanName }}
          </dd>
        </div>
      </dl>
    </template>

    <template #actions>
      <UButton
        type="button"
        label="Simulate Admin Approval"
        color="primary"
        block
        :loading="switching"
        class="h-11"
        @click="switchPersona('user_approved', '/onboarding/approved')"
      />
      <UButton
        to="/onboarding/profile"
        label="Review onboarding details"
        variant="outline"
        color="neutral"
        block
        class="bg-surface/80"
      />
      <UButton
        type="button"
        label="Log out"
        variant="ghost"
        color="neutral"
        block
        :disabled="switching"
        class="text-muted hover:text-ink"
        @click="logout('/login')"
      />
    </template>
  </AuthStatusCard>
</template>
