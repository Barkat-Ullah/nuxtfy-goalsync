<script setup lang="ts">
definePageMeta({
  layout: 'auth',
  authCentered: true
})

const { isAuthenticated, isApproved } = useAuth()

const primaryTarget = computed(() =>
  isAuthenticated.value && isApproved.value ? '/dashboard' : '/login'
)
</script>

<template>
  <AuthStatusCard
    image-src="/images/status-request-approved.png"
    image-alt="Approved document with green checkmark and stamp"
    title="Request Approved!"
    description="Congratulations — your request has been successfully approved. You can now access all features linked to this request."
  >
    <template #actions>
      <UButton
        :to="primaryTarget"
        :label="primaryTarget === '/dashboard' ? 'Log in to Dashboard' : 'Log in'"
        color="primary"
        block
        class="h-11"
      />
    </template>
  </AuthStatusCard>
</template>
