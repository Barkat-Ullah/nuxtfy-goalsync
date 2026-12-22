<script setup lang="ts">
withDefaults(
  defineProps<{
    label?: string
    loading?: boolean
    disabled?: boolean
  }>(),
  {
    label: 'Google Login',
    loading: false,
    disabled: false
  }
)

const emit = defineEmits<{
  click: []
}>()
</script>

<template>
  <UButton
    type="button"
    color="neutral"
    variant="outline"
    block
    :loading="loading"
    :disabled="disabled || loading"
    class="h-11 border-border bg-surface text-ink hover:bg-page"
    @click="emit('click')"
  >
    <template #leading>
      <UIcon name="i-simple-icons-google" class="size-4 shrink-0 text-brand-500" aria-hidden="true" />
    </template>
    {{ label }}
  </UButton>
</template>
