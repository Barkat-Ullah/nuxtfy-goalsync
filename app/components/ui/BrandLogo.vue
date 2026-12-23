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

const imgHeightClass = {
  sm: 'h-8',
  md: 'h-10',
  lg: 'h-14'
}
</script>

<template>
  <NuxtLink
    :to="to"
    class="inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
    aria-label="GoalShare home"
  >
    <img
      src="/images/m-logo.png"
      alt="GoalShare"
      width="991"
      height="1332"
      class="w-auto shrink-0 object-contain"
      :class="imgHeightClass[size]"
    >

    <span v-if="!compact && subtitle" class="flex flex-col leading-none">
      <span class="text-xs font-semibold tracking-wide text-muted uppercase">
        {{ subtitle }}
      </span>
    </span>
  </NuxtLink>
</template>
