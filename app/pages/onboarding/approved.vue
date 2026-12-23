<script setup lang="ts">
definePageMeta({
  layout: 'auth',
  authCentered: true
})

const { logout, switching } = useAuth()

async function handleProceedToLogin() {
  if (switching.value) return
  await logout('/login')
}
</script>

<template>
  <AuthStatusCard
    image-src="/images/approve.png"
    image-alt="Approved document with green checkmark and stamp"
    title="Request Approved!"
    description="Congratulations — your request has been successfully approved. You can now access all features linked to this request."
  >
    <template #actions>
      <UButton
        type="button"
        label="Log in"
        color="primary"
        block
        :loading="switching"
        class="h-11"
        @click="handleProceedToLogin"
      />
    </template>
  </AuthStatusCard>
</template>
