<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    title: string
    description: string
    email?: string
    submitLabel?: string
    resendLabel?: string
    loading?: boolean
    errorMessage?: string | null
  }>(),
  {
    email: undefined,
    submitLabel: 'Apply Code',
    resendLabel: 'Send Again',
    loading: false,
    errorMessage: null
  }
)

const emit = defineEmits<{
  submit: [code: string]
  resend: []
}>()

const digits = ref<string[]>([])
const localError = ref<string | null>(null)
const cooldown = ref(0)
let timer: ReturnType<typeof setInterval> | null = null

const codeValue = computed(() =>
  digits.value.map(item => (item ?? '').trim()).join('')
)

const displayError = computed(() => props.errorMessage || localError.value)

watch(digits, () => {
  if (localError.value) {
    localError.value = null
  }
}, { deep: true })

function handleSubmit() {
  if (props.loading) return

  if (!/^\d{5}$/.test(codeValue.value)) {
    localError.value = 'Enter the 5-digit numeric code sent to your email.'
    return
  }

  localError.value = null
  emit('submit', codeValue.value)
}

function handleResend() {
  if (cooldown.value > 0 || props.loading) return
  emit('resend')
  cooldown.value = 30

  if (timer) clearInterval(timer)
  timer = setInterval(() => {
    cooldown.value -= 1
    if (cooldown.value <= 0 && timer) {
      clearInterval(timer)
      timer = null
    }
  }, 1000)
}

onBeforeUnmount(() => {
  if (timer) clearInterval(timer)
})
</script>

<template>
  <div>
    <div class="mb-6 text-center">
      <h1 class="text-2xl font-bold tracking-tight text-ink">
        {{ title }}
      </h1>
      <p class="mt-2 text-sm leading-relaxed text-muted">
        {{ description }}
      </p>
      <p v-if="email" class="mt-1.5 text-xs font-medium text-ink">
        Sent to <span class="text-brand-600">{{ email }}</span>
      </p>
    </div>

    <div
      v-if="displayError"
      role="alert"
      class="mb-5 flex items-start gap-2.5 rounded-lg border border-accent-200 bg-accent-50 px-3.5 py-3 text-sm text-accent-700"
    >
      <UIcon name="i-lucide-alert-circle" class="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      <span>{{ displayError }}</span>
    </div>

    <form class="flex flex-col items-center gap-6" @submit.prevent="handleSubmit">
      <UFormField label="5-digit verification code" name="code" class="w-full text-center" :ui="{ label: 'sr-only' }">
        <div class="flex justify-center">
          <UPinInput
            v-model="digits"
            :length="5"
            type="text"
            otp
            placeholder="·"
            size="xl"
            color="primary"
            :disabled="loading"
            :ui="{
              root: 'gap-2.5 sm:gap-3',
              base: 'size-12 sm:size-13 rounded-lg bg-surface text-base font-bold text-ink tabular-nums'
            }"
            @complete="handleSubmit"
          />
        </div>
      </UFormField>

      <div class="flex w-full flex-col gap-3">
        <UButton
          type="submit"
          :label="submitLabel"
          color="primary"
          block
          :loading="loading"
          class="h-11"
        />

        <UButton
          type="button"
          variant="ghost"
          color="neutral"
          block
          :disabled="cooldown > 0 || loading"
          class="h-10 text-sm font-medium text-ink hover:bg-page"
          @click="handleResend"
        >
          <span v-if="cooldown > 0" class="tabular-nums text-muted">
            {{ resendLabel }} ({{ cooldown }}s)
          </span>
          <span v-else>{{ resendLabel }}</span>
        </UButton>
      </div>
    </form>

    <div v-if="$slots.footer" class="mt-5 text-center">
      <slot name="footer" />
    </div>
  </div>
</template>
