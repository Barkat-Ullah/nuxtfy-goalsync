<script setup lang="ts">
withDefaults(
  defineProps<{
    title: string
    backTo?: string
    subtitle?: string
  }>(),
  {
    backTo: '/dashboard',
    subtitle: undefined
  }
)
</script>

<template>
  <div class="mb-5 flex flex-wrap items-center justify-between gap-3">
    <div class="flex min-w-0 items-center gap-2">
      <UButton
        v-if="backTo"
        :to="backTo"
        icon="i-lucide-chevron-left"
        variant="ghost"
        color="neutral"
        aria-label="Go back"
        class="size-10 justify-center rounded-full p-0 text-ink hover:bg-surface/65"
      />
      <div class="min-w-0">
        <h1 class="truncate text-2xl font-bold tracking-tight text-ink">
          {{ title }}
        </h1>
        <p v-if="subtitle" class="mt-0.5 text-xs text-muted sm:text-sm">
          {{ subtitle }}
        </p>
      </div>
    </div>

    <div v-if="$slots.actions" class="flex shrink-0 items-center gap-2">
      <slot name="actions" />
    </div>
  </div>
</template>
