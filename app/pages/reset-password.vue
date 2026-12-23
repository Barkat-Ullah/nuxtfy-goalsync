<script setup lang="ts">
import { z } from 'zod'
import type { FormSubmitEvent } from '@nuxt/ui'

definePageMeta({
  layout: 'auth'
})

const toast = useToast()

const schema = z.object({
  newPassword: z.string().min(8, 'New password must be at least 8 characters.'),
  confirmPassword: z.string().min(8, 'Please confirm your new password.')
}).refine(data => data.newPassword === data.confirmPassword, {
  message: 'Passwords do not match.',
  path: ['confirmPassword']
})

type ResetPasswordState = z.output<typeof schema>

const state = reactive<ResetPasswordState>({
  newPassword: '',
  confirmPassword: ''
})

const submitting = ref(false)
const submitError = ref<string | null>(null)

async function onSubmit(_event: FormSubmitEvent<ResetPasswordState>) {
  if (submitting.value) return
  submitError.value = null
  submitting.value = true

  try {
    toast.add({
      title: 'Password updated',
      description: 'You can now log in with your new password.',
      icon: 'i-lucide-check-circle-2',
      color: 'success'
    })

    await navigateTo('/login', { replace: true })
  } catch {
    submitError.value = 'Could not reset your password. Please try again.'
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <div>
    <div class="mb-6 text-center">
      <h1 class="text-2xl font-bold tracking-tight text-ink">
        Reset Password
      </h1>
      <p class="mx-auto mt-1.5 max-w-xs text-sm leading-relaxed text-muted">
        Create a new password for your GoalShare account.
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
      class="flex flex-col gap-4"
      @submit="onSubmit"
    >
      <UFormField label="New Password" name="newPassword" required>
        <PasswordInput
          id="reset-new-password"
          v-model="state.newPassword"
          name="newPassword"
          placeholder="At least 8 characters"
          autocomplete="new-password"
          enterkeyhint="next"
          required
        />
      </UFormField>

      <UFormField label="Confirm Password" name="confirmPassword" required>
        <PasswordInput
          id="reset-confirm-password"
          v-model="state.confirmPassword"
          name="confirmPassword"
          placeholder="Re-enter new password"
          autocomplete="new-password"
          enterkeyhint="done"
          required
        />
      </UFormField>

      <UButton
        type="submit"
        label="Reset Password"
        color="primary"
        block
        :loading="submitting"
        class="mt-1 h-11"
      />
    </UForm>

    <p class="mt-5 text-center text-sm text-muted">
      <NuxtLink
        to="/login"
        class="font-medium text-brand-600 transition-colors duration-150 hover:text-brand-700"
      >
        Back to Log in
      </NuxtLink>
    </p>
  </div>
</template>
