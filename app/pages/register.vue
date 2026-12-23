<script setup lang="ts">
import { z } from 'zod'
import type { FormSubmitEvent } from '@nuxt/ui'

definePageMeta({
  layout: 'auth'
})

const toast = useToast()
const { switchPersona, switching } = useAuth()

const DEMO_REGISTER_USER = {
  fullName: 'Marcus Bell',
  email: 'marcus.bell@goalshare.app',
  password: 'GoalShare@123',
  confirmPassword: 'GoalShare@123',
  acceptedTerms: true
}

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
  ...DEMO_REGISTER_USER
})

const submitError = ref<string | null>(null)
const submitting = ref(false)

function fillDemoUser() {
  Object.assign(state, DEMO_REGISTER_USER)
  submitError.value = null
}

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
</script>

<template>
  <div>
    <div class="mb-4 flex items-center justify-between gap-2">
      <div>
        <h1 class="text-xl font-bold tracking-tight text-ink sm:text-2xl">
          Create an Account
        </h1>
        <p class="mt-0.5 text-xs text-muted sm:text-sm">
          Start your 3-month free trial in minutes.
        </p>
      </div>

      <UButton
        type="button"
        label="Demo User"
        icon="i-lucide-user-check"
        size="xs"
        variant="soft"
        color="primary"
        class="shrink-0"
        @click="fillDemoUser"
      />
    </div>

    <div
      v-if="submitError"
      role="alert"
      class="mb-3 flex items-start gap-2 rounded-lg border border-accent-200 bg-accent-50 px-3 py-2 text-xs text-accent-700"
    >
      <UIcon name="i-lucide-alert-circle" class="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      <span>{{ submitError }}</span>
    </div>

    <UForm
      :schema="schema"
      :state="state"
      :validate-on="['blur', 'change']"
      class="flex flex-col gap-3"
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

      <UFormField label="Password" name="password" required>
        <PasswordInput
          id="register-password"
          v-model="state.password"
          name="password"
          placeholder="At least 8 characters"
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
            <span class="text-xs leading-snug text-muted">
              By continuing, you confirm that you are 18+ and agree to our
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
        class="mt-1 h-10"
      />
    </UForm>

    <div class="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-muted sm:text-sm">
      <span>
        Already have an account?
        <NuxtLink
          to="/login"
          class="font-medium text-brand-600 transition-colors duration-150 hover:text-brand-700"
        >
          Log in
        </NuxtLink>
      </span>

      <button
        type="button"
        class="cursor-pointer font-medium text-brand-600 transition-colors duration-150 hover:text-brand-700"
        :disabled="switching"
        @click="switchPersona('user_approved', '/dashboard')"
      >
        Open Demo Dashboard →
      </button>
    </div>
  </div>
</template>
