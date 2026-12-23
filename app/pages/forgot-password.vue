<script setup lang="ts">
import { z } from 'zod'
import type { FormSubmitEvent } from '@nuxt/ui'

definePageMeta({
  layout: 'auth'
})

const toast = useToast()

const DEMO_RESET_EMAIL = 'hannah.reyes@goalshare.app'

const schema = z.object({
  email: z.string().trim().email('Enter a valid email address.')
})

type ForgotFormState = z.output<typeof schema>

const state = reactive<ForgotFormState>({
  email: DEMO_RESET_EMAIL
})

const submitting = ref(false)
const submitError = ref<string | null>(null)

async function onSubmit(event: FormSubmitEvent<ForgotFormState>) {
  if (submitting.value) return
  submitError.value = null
  submitting.value = true

  try {
    toast.add({
      title: 'Reset code sent',
      description: `Check ${event.data.email} for your 5-digit reset code.`,
      icon: 'i-lucide-mail',
      color: 'success'
    })

    await navigateTo({
      path: '/reset-code',
      query: { email: event.data.email }
    })
  } catch {
    submitError.value = 'Unable to send reset email right now. Please try again.'
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <div>
    <div class="mb-6 text-center">
      <h1 class="text-2xl font-bold tracking-tight text-ink">
        Forgot Password
      </h1>
      <p class="mx-auto mt-1.5 max-w-xs text-sm leading-relaxed text-muted">
        Enter your email here. Provide a valid email to reset your password.
      </p>
    </div>

    <div
      v-if="submitError"
      role="alert"
      class="mb-4 flex items-start gap-2.5 rounded-lg border border-accent-200 bg-accent-50 px-3.5 py-2.5 text-sm text-accent-700"
    >
      <UIcon name="i-lucide-alert-circle" class="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      <span>{{ submitError }}</span>
    </div>

    <UForm
      :schema="schema"
      :state="state"
      :validate-on="['blur', 'change']"
      class="flex flex-col gap-5"
      @submit="onSubmit"
    >
      <UFormField label="Email Address" name="email" required>
        <UInput
          id="forgot-email"
          v-model="state.email"
          name="email"
          type="email"
          placeholder="Email Address"
          autocomplete="username"
          spellcheck="false"
          enterkeyhint="done"
          required
          class="w-full"
        />
      </UFormField>

      <UButton
        type="submit"
        label="Send Email"
        color="primary"
        block
        :loading="submitting"
        class="h-11"
      />
    </UForm>

    <p class="mt-5 text-center text-sm text-muted">
      Remember your password?
      <NuxtLink
        to="/login"
        class="font-medium text-brand-600 transition-colors duration-150 hover:text-brand-700"
      >
        Log in
      </NuxtLink>
    </p>
  </div>
</template>
