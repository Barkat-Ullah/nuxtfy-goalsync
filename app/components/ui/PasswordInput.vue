<script setup lang="ts">
const model = defineModel<string>({ default: '' })

withDefaults(
  defineProps<{
    id?: string
    name?: string
    placeholder?: string
    autocomplete?: 'current-password' | 'new-password'
    enterkeyhint?: 'next' | 'done' | 'go'
    disabled?: boolean
    required?: boolean
  }>(),
  {
    id: undefined,
    name: 'password',
    placeholder: 'Enter your password',
    autocomplete: 'current-password',
    enterkeyhint: 'done',
    disabled: false,
    required: true
  }
)

const visible = ref(false)
</script>

<template>
  <UInput
    :id="id"
    v-model="model"
    :name="name"
    :type="visible ? 'text' : 'password'"
    :placeholder="placeholder"
    :autocomplete="autocomplete"
    :enterkeyhint="enterkeyhint"
    :disabled="disabled"
    :required="required"
    class="w-full"
    :ui="{ trailing: 'pe-1' }"
  >
    <template #trailing>
      <UButton
        type="button"
        color="neutral"
        variant="ghost"
        size="sm"
        :icon="visible ? 'i-lucide-eye-off' : 'i-lucide-eye'"
        :aria-label="visible ? 'Hide password' : 'Show password'"
        :aria-pressed="visible"
        class="size-8 justify-center p-0 text-muted hover:text-ink"
        @click="visible = !visible"
      />
    </template>
  </UInput>
</template>
