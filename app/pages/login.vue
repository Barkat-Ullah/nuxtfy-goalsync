<script setup lang="ts">
import { z } from 'zod'
import type { FormSubmitEvent } from '@nuxt/ui'

definePageMeta({
  layout: 'auth'
})

const route = useRoute()
const toast = useToast()
const { switchPersona, switching } = useAuth()

const schema = z.object({
  email: z.string().trim().email('Enter a valid email address.'),
  password: z.string().min(6, 'Password must be at least 6 characters.')
})

type LoginFormState = z.output<typeof schema>

const state = reactive<LoginFormState>({
  email: '',
  password: ''
})

const submitError = ref<string | null>(null)
const submitting = ref(false)

async function onSubmit(event: FormSubmitEvent<LoginFormState>) {
  if (submitting.value || switching.value) return
  submitError.value = null
  submitting.value = true

  try {
    const emailLower = event.data.email.toLowerCase()
    const targetPersona = emailLower.includes('pending')
      ? 'user_pending'
      : 'user_approved'

    toast.add({
      title: 'Signed in',
      description: 'Welcome back to GoalShare.',
      icon: 'i-lucide-check-circle-2',
      color: 'success'
    })

    await switchPersona(targetPersona)
  } catch {
    submitError.value = 'Unable to sign in right now. Please try again.'
  } finally {
    submitting.value = false
  }
}

async function handleGoogleLogin() {
  if (submitting.value || switching.value) return
  submitError.value = null
  await switchPersona('user_approved', '/dashboard')
}
</script>

<template>
  <div>
    <div class="mb-6">
      <h1 class="text-2xl font-bold tracking-tight text-ink">
        Log in to GoalShare
      </h1>
      <p class="mt-1.5 text-sm text-muted">
        Welcome back. Enter your email and password to continue.
      </p>
    </div>

    <div
      v-if="route.query.reason === 'expired'"
      role="alert"
      class="mb-5 flex items-start gap-2.5 rounded-lg border border-accent-200 bg-accent-50 px-3.5 py-3 text-sm text-accent-700"
    >
      <UIcon name="i-lucide-alert-circle" class="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      <span>Your session has expired. Please log in again.</span>
    </div>

    <div
      v-if="submitError"
      role="alert"
      class="mb-5 flex items-start gap-2.5 rounded-lg border border-accent-200 bg-accent-50 px-3.5 py-3 text-sm text-accent-700"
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
      <UFormField label="Email Address" name="email" required>
        <UInput
          id="login-email"
          v-model="state.email"
          name="email"
          type="email"
          placeholder="Email Address"
          autocomplete="username"
          spellcheck="false"
          enterkeyhint="next"
          required
          class="w-full"
        />
      </UFormField>

      <UFormField label="Password" name="password" required>
        <template #hint>
          <NuxtLink
            to="/forgot-password"
            class="text-xs font-medium text-brand-600 transition-colors duration-150 hover:text-brand-700"
          >
            Forgot password?
          </NuxtLink>
        </template>
        <PasswordInput
          id="login-password"
          v-model="state.password"
          name="password"
          placeholder="Enter your password"
          autocomplete="current-password"
          enterkeyhint="done"
          required
        />
      </UFormField>

      <UButton
        type="submit"
        label="Log in"
        color="primary"
        block
        :loading="submitting || switching"
        class="mt-2 h-11"
      />
    </UForm>

    <p class="mt-5 text-center text-sm text-muted">
      Don't have an account?
      <NuxtLink
        to="/register"
        class="font-medium text-brand-600 transition-colors duration-150 hover:text-brand-700"
      >
        Create an account
      </NuxtLink>
    </p>

    <div class="my-5 flex items-center gap-3" aria-hidden="true">
      <div class="h-px flex-1 bg-border" />
      <span class="text-xs font-medium text-muted">or</span>
      <div class="h-px flex-1 bg-border" />
    </div>

    <GoogleAuthButton
      label="Google Login"
      :loading="switching"
      @click="handleGoogleLogin"
    />

    <!-- Mock demo quick-access for reviewing user & onboarding flows -->
    <div class="mt-6 rounded-xl border border-border bg-page p-3.5">
      <p class="text-xs font-medium text-muted">
        Mock session shortcuts
      </p>
      <div class="mt-2 flex flex-wrap gap-2">
        <UButton
          type="button"
          label="Approved User"
          size="xs"
          variant="outline"
          color="neutral"
          class="bg-surface"
          :loading="switching"
          @click="switchPersona('user_approved', '/dashboard')"
        />
        <UButton
          type="button"
          label="Onboarding User"
          size="xs"
          variant="outline"
          color="neutral"
          class="bg-surface"
          :loading="switching"
          @click="switchPersona('user_pending', '/onboarding/profile')"
        />
      </div>
    </div>
  </div>
</template>
