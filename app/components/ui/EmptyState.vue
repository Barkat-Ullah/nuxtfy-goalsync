<script setup lang="ts">
withDefaults(
  defineProps<{
    icon?: string
    title: string
    description: string
    actionLabel?: string
    actionTo?: string
    loading?: boolean
  }>(),
  {
    icon: 'i-lucide-inbox',
    actionLabel: undefined,
    actionTo: undefined,
    loading: false
  }
)

const emit = defineEmits<{
  action: []
}>()
</script>

<template>
  <div class="flex flex-col items-center rounded-xl border border-border bg-surface px-5 py-8 text-center shadow-xs">
    <span class="flex size-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600" aria-hidden="true">
      <UIcon :name="icon" class="size-5" />
    </span>
    <h3 class="mt-3 text-base font-bold text-ink">
      {{ title }}
    </h3>
    <p class="mt-1 max-w-sm text-sm text-muted">
      {{ description }}
    </p>
    <div v-if="actionLabel" class="mt-4">
      <UButton
        v-if="actionTo"
        :to="actionTo"
        :label="actionLabel"
        color="primary"
      />
      <UButton
        v-else
        type="button"
        :label="actionLabel"
        color="primary"
        :loading="loading"
        @click="emit('action')"
      />
    </div>
  </div>
</template>
