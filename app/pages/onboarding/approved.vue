<script setup lang="ts">
definePageMeta({
  layout: 'auth',
  authCentered: true
})
</script>

<template>
  <section class="rounded-2xl border border-border bg-surface p-6 text-center shadow-xs sm:p-8">
    <span class="mx-auto flex size-14 items-center justify-center rounded-2xl bg-success-50 text-success-600" aria-hidden="true">
      <UIcon name="i-lucide-check-circle-2" class="size-7" />
    </span>

    <h1 class="mt-5 text-2xl font-bold tracking-tight text-ink">
      You're Approved!
    </h1>
    <p class="mt-2 text-sm leading-relaxed text-muted">
      Your GoalShare workspace is ready. Start setting daily goals, tracking client sessions, and staying on top of your earnings.
    </p>

    <div class="mt-6">
      <UButton
        to="/dashboard"
        label="Go to Dashboard"
        trailing-icon="i-lucide-arrow-right"
        color="primary"
        block
        class="h-11"
      />
    </div>
  </section>
</template>
