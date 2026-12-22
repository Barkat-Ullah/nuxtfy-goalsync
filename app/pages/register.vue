<script setup lang="ts">
import { z } from 'zod'
import type { FormSubmitEvent } from '@nuxt/ui'

definePageMeta({
  layout: 'auth'
})

const toast = useToast()
const { switchPersona, switching } = useAuth()

const schema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name.'),
  email: z.string().trim().email('Enter a valid email address.'),
  password: z.string().min(8, 'Password must be at least 8 characters.'),
  confirmPassword: z.string().min(8, 'Please confirm your password.'),
  acceptedTerms: z.boolean().refine(val => val === true, {
    message: 'You must confirm you are 18+ and agree to the Terms & Privacy Policy.'
  })
}).refine(data => data.password === data.confirmPassword, {
  message: 'Passwords do not match.',
  path: ['confirmPassword']
})

type RegisterFormState = z.output<typeof schema>

const state = reactive<RegisterFormState>({
  fullName: '',
  email: '',
  password: '',
  confirmPassword: '',
  acceptedTerms: false
})

const submitError = ref<string | null>(null)
const submitting = ref(false)

async function onSubmit(event: FormSubmitEvent<RegisterFormState>) {
  if (submitting.value || switching.value) return
  submitError.value = null
  submitting.value = true

  try {
    toast.add({
      title: 'Verification code sent',
      description: `Check ${event.data.email} for your 5-digit code.`,
      icon: 'i-lucide-mail',
      color: 'success'
    })
    await navigateTo({
      path: '/verify',
      query: { email: event.data.email }
    })
  } catch {
    submitError.value = 'Could not create your account. Please try again.'
  } finally {
    submitting.value = false
  }
}

async function handleGoogleRegister() {
  if (submitting.value || switching.value) return
  submitError.value = null
  await switchPersona('user_pending', '/onboarding/profile')
}
</script>

<template>
  <div>
    <div class="mb-6">
      <h1 class="text-2xl font-bold tracking-tight text-ink">
        Create an Account
      </h1>
      <p class="mt-1.5 text-sm text-muted">
        Start your 3-month free trial and organize your goals in minutes.
      </p>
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
      <UFormField label="Full Name" name="fullName" required>
        <UInput
          id="register-name"
          v-model="state.fullName"
          name="fullName"
          type="text"
          placeholder="Full name"
          autocomplete="name"
          enterkeyhint="next"
          required
          class="w-full"
        />
      </UFormField>

      <UFormField label="Email Address" name="email" required>
        <UInput
          id="register-email"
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

      <UFormField label="Password" name="password" help="At least 8 characters." required>
        <PasswordInput
          id="register-password"
          v-model="state.password"
          name="password"
          placeholder="Create a password"
          autocomplete="new-password"
          enterkeyhint="next"
          required
        />
      </UFormField>

      <UFormField label="Confirm Password" name="confirmPassword" required>
        <PasswordInput
          id="register-confirm-password"
          v-model="state.confirmPassword"
          name="confirmPassword"
          placeholder="Re-enter your password"
          autocomplete="new-password"
          enterkeyhint="done"
          required
        />
      </UFormField>

      <UFormField name="acceptedTerms">
        <UCheckbox
          id="register-terms"
          v-model="state.acceptedTerms"
          name="acceptedTerms"
          color="primary"
        >
          <template #label>
            <span class="text-xs leading-relaxed text-muted">
              By continuing, you confirm that you are 18 years or older and agree to our
              <NuxtLink to="/register#terms" class="font-medium text-brand-600 hover:underline">Terms &amp; Conditions</NuxtLink>
              and
              <NuxtLink to="/register#privacy" class="font-medium text-brand-600 hover:underline">Privacy Policy</NuxtLink>.
            </span>
          </template>
        </UCheckbox>
      </UFormField>

      <UButton
        type="submit"
        label="Continue"
        color="primary"
        block
        :loading="submitting || switching"
        class="mt-1 h-11"
      />
    </UForm>

    <p class="mt-5 text-center text-sm text-muted">
      Already have an account?
      <NuxtLink
        to="/login"
        class="font-medium text-brand-600 transition-colors duration-150 hover:text-brand-700"
      >
        Log in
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
      @click="handleGoogleRegister"
    />
  </div>
</template>
