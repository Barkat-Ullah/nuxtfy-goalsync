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
  <section class="rounded-2xl border border-border bg-surface p-6 text-center shadow-xs sm:p-8">
    <span class="mx-auto flex size-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600" aria-hidden="true">
      <UIcon name="i-lucide-clock-3" class="size-7" />
    </span>

    <h1 class="mt-5 text-2xl font-bold tracking-tight text-ink">
      Account Pending Approval
    </h1>
    <p class="mt-2 text-sm leading-relaxed text-muted">
      Thanks for completing your setup. An administrator is reviewing your registration and you will have full access once approved.
    </p>

    <dl class="mt-6 divide-y divide-border rounded-xl border border-border bg-page text-left text-sm">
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

    <div class="mt-6 flex flex-col gap-2.5">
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
    </div>
  </section>
</template>
