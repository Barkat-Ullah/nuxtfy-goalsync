<script setup lang="ts">
withDefaults(
  defineProps<{
    to?: string
    compact?: boolean
    subtitle?: string
    size?: 'sm' | 'md'
  }>(),
  {
    to: '/',
    compact: false,
    subtitle: undefined,
    size: 'md'
  }
)
</script>

<template>
  <NuxtLink
    :to="to"
    class="inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
    aria-label="GoalShare home"
  >
    <span
      class="inline-flex shrink-0 items-center justify-center rounded-lg bg-brand-500 text-white shadow-xs"
      :class="size === 'sm' ? 'size-8' : 'size-9'"
      aria-hidden="true"
    >
      <UIcon name="i-lucide-target" :class="size === 'sm' ? 'size-4' : 'size-5'" />
    </span>

    <span v-if="!compact" class="flex flex-col leading-none">
      <span
        class="font-bold tracking-tight text-ink"
        :class="size === 'sm' ? 'text-base' : 'text-lg'"
      >
        GoalShare
      </span>
      <span v-if="subtitle" class="mt-0.5 text-xs font-medium text-muted">
        {{ subtitle }}
      </span>
    </span>
  </NuxtLink>
</template>
