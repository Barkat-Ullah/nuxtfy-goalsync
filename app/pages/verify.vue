<script setup lang="ts">
definePageMeta({
  layout: 'auth'
})

const route = useRoute()
const toast = useToast()
const { switchPersona, switching } = useAuth()

const email = computed(() =>
  typeof route.query.email === 'string' && route.query.email.trim()
    ? route.query.email.trim()
    : undefined
)

const submitting = ref(false)
const submitError = ref<string | null>(null)

async function handleVerify(code: string) {
  if (submitting.value || switching.value) return
  submitError.value = null
  submitting.value = true

  try {
    if (code === '00000') {
      submitError.value = 'Invalid authentication code. Please check your email and try again.'
      return
    }

    toast.add({
      title: 'Email verified',
      description: 'Continue setting up your GoalShare profile.',
      icon: 'i-lucide-check-circle-2',
      color: 'success'
    })

    await switchPersona('user_pending', '/onboarding/profile')
  } finally {
    submitting.value = false
  }
}

function handleResend() {
  toast.add({
    title: 'Code sent again',
    description: email.value
      ? `A fresh 5-digit verification code was sent to ${email.value}.`
      : 'A fresh 5-digit verification code was sent to your email.',
    icon: 'i-lucide-mail',
    color: 'primary'
  })
}
</script>

<template>
  <CodeVerificationForm
    title="Apply Code Here"
    description="Please check your email. Enter the 5-digit authentication code below."
    :email="email"
    submit-label="Apply Code"
    resend-label="Send Again"
    :loading="submitting || switching"
    :error-message="submitError"
    @submit="handleVerify"
    @resend="handleResend"
  >
    <template #footer>
      <div class="flex flex-col items-center gap-1.5">
        <p class="text-xs text-muted">
          Demo: enter any 5 digits (e.g. <span class="font-medium text-ink tabular-nums">12345</span>)
        </p>
        <NuxtLink
          to="/register"
          class="text-sm font-medium text-muted transition-colors duration-150 hover:text-ink"
        >
          Back to Create an Account
        </NuxtLink>
      </div>
    </template>
  </CodeVerificationForm>
</template>
