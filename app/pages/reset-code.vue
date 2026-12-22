<script setup lang="ts">
definePageMeta({
  layout: 'auth'
})

const route = useRoute()
const toast = useToast()

const email = computed(() =>
  typeof route.query.email === 'string' && route.query.email.trim()
    ? route.query.email.trim()
    : undefined
)

const submitting = ref(false)
const submitError = ref<string | null>(null)

async function handleVerify(code: string) {
  if (submitting.value) return
  submitError.value = null
  submitting.value = true

  try {
    if (code === '00000') {
      submitError.value = 'Invalid reset code. Please double-check the 5-digit code from your email.'
      return
    }

    toast.add({
      title: 'Reset code verified',
      description: 'You can now set a new password.',
      icon: 'i-lucide-check-circle-2',
      color: 'success'
    })

    await navigateTo({
      path: '/reset-password',
      query: email.value ? { email: email.value } : undefined
    })
  } finally {
    submitting.value = false
  }
}

function handleResend() {
  toast.add({
    title: 'Reset code sent again',
    description: email.value
      ? `We sent another 5-digit reset code to ${email.value}.`
      : 'We sent another 5-digit reset code to your email.',
    icon: 'i-lucide-mail',
    color: 'primary'
  })
}
</script>

<template>
  <CodeVerificationForm
    title="Apply Reset Code"
    description="Please check your email. Enter the 5-digit reset code below."
    :email="email"
    submit-label="Apply Code"
    resend-label="Send Again"
    :loading="submitting"
    :error-message="submitError"
    @submit="handleVerify"
    @resend="handleResend"
  >
    <template #footer>
      <NuxtLink
        to="/forgot-password"
        class="text-sm font-medium text-muted transition-colors duration-150 hover:text-ink"
      >
        Use a different email
      </NuxtLink>
    </template>
  </CodeVerificationForm>
</template>
