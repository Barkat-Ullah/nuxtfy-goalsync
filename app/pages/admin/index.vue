<script setup lang="ts">
import { z } from 'zod'
import type { FormSubmitEvent } from '@nuxt/ui'

definePageMeta({
  layout: 'auth'
})

const toast = useToast()
const { switchPersona, switching } = useAuth()

const DEMO_ADMIN = {
  email: 'admin@goalshare.app',
  password: 'GoalShare@123'
}

const schema = z.object({
  email: z.string().trim().email('Enter a valid administrator email.'),
  password: z.string().min(6, 'Password must be at least 6 characters.')
})

type AdminLoginState = z.output<typeof schema>

const state = reactive<AdminLoginState>({
  ...DEMO_ADMIN
})

const submitting = ref(false)
const submitError = ref<string | null>(null)

async function onSubmit(_event: FormSubmitEvent<AdminLoginState>) {
  if (submitting.value || switching.value) return
  submitError.value = null
  submitting.value = true

  try {
    toast.add({
      title: 'Admin signed in',
      description: 'Opening GoalShare Admin Console.',
      icon: 'i-lucide-shield-check',
      color: 'success'
    })
    await switchPersona('admin', '/admin/users')
  } catch {
    submitError.value = 'Unable to sign in. Please try again.'
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <div>
    <div class="mb-6">
      <h1 class="text-2xl font-bold tracking-tight text-ink">
        Admin Sign In
      </h1>
      <p class="mt-1 text-sm text-muted">
        Sign in with your administrator credentials to manage GoalShare.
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
      <UFormField label="Admin Email" name="email" required>
        <UInput
          id="admin-email"
          v-model="state.email"
          name="email"
          type="email"
          placeholder="admin@goalshare.app"
          autocomplete="username"
          spellcheck="false"
          enterkeyhint="next"
          required
          class="w-full"
        />
      </UFormField>

      <UFormField label="Password" name="password" required>
        <PasswordInput
          id="admin-password"
          v-model="state.password"
          name="password"
          placeholder="Enter admin password"
          autocomplete="current-password"
          enterkeyhint="done"
          required
        />
      </UFormField>

      <UButton
        type="submit"
        label="Sign In"
        color="primary"
        block
        :loading="submitting || switching"
        class="mt-1 h-11"
      />
    </UForm>
  </div>
</template>
