<script setup lang="ts">
import type { SubscriptionPlan } from '#shared/types/subscription'

definePageMeta({
  layout: 'auth'
})

const toast = useToast()
const { draft } = useOnboardingState()

const { data, status, error, refresh } = await useFetch<{ plans: SubscriptionPlan[] }>(
  '/api/subscription-plans'
)

const plans = computed(() => data.value?.plans ?? [])
const selectedPlanId = ref<SubscriptionPlan['id']>(draft.value.selectedPlanId || 'trial')
const submitting = ref(false)

async function handleSubmit() {
  if (submitting.value || !selectedPlanId.value) return
  submitting.value = true

  try {
    draft.value.selectedPlanId = selectedPlanId.value
    const chosen = plans.value.find(plan => plan.id === selectedPlanId.value)

    toast.add({
      title: 'Plan selected',
      description: chosen
        ? `${chosen.name} (${chosen.priceLabel}) saved to your account.`
        : 'Your subscription choice has been saved.',
      icon: 'i-lucide-check-circle-2',
      color: 'success'
    })

    await navigateTo('/onboarding/pending')
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <div>
    <OnboardingStepper :current-step="2" />

    <div class="mb-6">
      <h1 class="text-2xl font-bold tracking-tight text-brand-500">
        Subscriptions
      </h1>
      <h2 class="mt-2 text-base font-bold text-ink">
        Your First 3 Months — On Us!
      </h2>
      <p class="mt-1.5 text-sm leading-relaxed text-muted">
        Sign up today and enjoy full access for 90 days. Cancel anytime. When you're ready, choose a plan that fits your business.
      </p>
    </div>

    <!-- Loading state -->
    <div v-if="status === 'pending'" class="flex flex-col gap-3" aria-busy="true">
      <USkeleton v-for="n in 3" :key="n" class="h-[78px] w-full rounded-xl" />
    </div>

    <!-- Error state -->
    <EmptyState
      v-else-if="error"
      icon="i-lucide-wifi-off"
      title="Could not load subscription plans"
      description="We were unable to retrieve current pricing. Please try again."
      action-label="Retry"
      @action="refresh()"
    />

    <!-- Empty state -->
    <EmptyState
      v-else-if="plans.length === 0"
      icon="i-lucide-credit-card"
      title="No plans available"
      description="Subscription options are currently unavailable. Check again in a moment."
      action-label="Reload plans"
      @action="refresh()"
    />

    <!-- Loaded plans -->
    <form v-else class="flex flex-col gap-4" @submit.prevent="handleSubmit">
      <fieldset class="flex flex-col gap-3">
        <legend class="sr-only">
          Choose a subscription plan
        </legend>

        <label
          v-for="plan in plans"
          :key="plan.id"
          class="flex cursor-pointer items-center justify-between gap-3 rounded-xl border p-4 transition-colors duration-150 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-brand-600"
          :class="selectedPlanId === plan.id
            ? 'border-brand-500 bg-brand-50 ring-1 ring-brand-500'
            : 'border-border bg-surface hover:border-brand-300'"
        >
          <input
            v-model="selectedPlanId"
            type="radio"
            name="subscriptionPlan"
            :value="plan.id"
            class="sr-only"
          >

          <div class="flex min-w-0 items-start gap-3">
            <span
              class="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors duration-150"
              :class="selectedPlanId === plan.id
                ? 'border-accent bg-accent text-white'
                : 'border-brand-400 bg-surface'"
              aria-hidden="true"
            >
              <UIcon v-if="selectedPlanId === plan.id" name="i-lucide-check" class="size-3" />
            </span>

            <div class="min-w-0">
              <div class="flex flex-wrap items-center gap-2">
                <span class="text-sm font-bold text-ink">
                  {{ plan.name }}
                </span>
                <span
                  v-if="plan.badge"
                  class="inline-flex items-center rounded-md border border-info-200 bg-info-50 px-1.5 py-0.5 text-xs font-medium text-info-700"
                >
                  {{ plan.badge }}
                </span>
              </div>
              <p class="mt-0.5 text-xs text-muted">
                {{ plan.description }}
              </p>
            </div>
          </div>

          <span class="shrink-0 text-sm font-bold text-brand-600 tabular-nums">
            {{ plan.priceLabel }}
          </span>
        </label>
      </fieldset>

      <UButton
        type="submit"
        label="Continue"
        color="primary"
        block
        :loading="submitting"
        class="mt-2 h-11"
      />
    </form>
  </div>
</template>
