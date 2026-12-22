<script setup lang="ts">
withDefaults(
  defineProps<{
    to?: string
    compact?: boolean
    subtitle?: string
    size?: 'sm' | 'md' | 'lg'
  }>(),
  {
    to: '/',
    compact: false,
    subtitle: undefined,
    size: 'md'
  }
)

const iconSizeClass = {
  sm: 'size-8',
  md: 'size-9',
  lg: 'size-12'
}

const textSizeClass = {
  sm: 'text-base',
  md: 'text-lg',
  lg: 'text-2xl'
}
</script>

<template>
  <NuxtLink
    :to="to"
    class="inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
    aria-label="GoalShare home"
  >
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      class="shrink-0"
      :class="iconSizeClass[size]"
      aria-hidden="true"
    >
      <!-- Target rings matching Splash reference -->
      <circle cx="20" cy="19" r="14" class="fill-accent" />
      <circle cx="20" cy="19" r="8.5" class="fill-surface" />
      <circle cx="20" cy="19" r="4" class="fill-accent" />
      <!-- Back right person -->
      <circle cx="34" cy="22" r="5" class="fill-ink" />
      <path d="M25.5 39C25.5 32.9249 29.3056 28 34 28C38.6944 28 42.5 32.9249 42.5 39V41H25.5V39Z" class="fill-brand-500" />
      <!-- Front left person -->
      <circle cx="23.5" cy="26.5" r="4.8" class="fill-ink" />
      <path d="M14.5 42C14.5 36.201 18.5294 31.5 23.5 31.5C28.4706 31.5 32.5 36.201 32.5 42V44H14.5V42Z" class="fill-brand-600" />
    </svg>

    <span v-if="!compact" class="flex flex-col leading-none">
      <span
        class="font-bold tracking-tight text-ink"
        :class="textSizeClass[size]"
      >
        GoalShare
      </span>
      <span v-if="subtitle" class="mt-0.5 text-xs font-medium text-muted">
        {{ subtitle }}
      </span>
    </span>
  </NuxtLink>
</template>
