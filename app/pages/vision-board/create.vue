<script setup lang="ts">
import { z } from 'zod'
import type { FormSubmitEvent } from '@nuxt/ui'

definePageMeta({
  layout: 'app'
})

const MAX_BYTES = 5 * 1024 * 1024
const ACCEPTED_TYPES = new Set(['image/jpeg', 'image/png'])

const toast = useToast()
const { addItem } = useVisionBoard()

interface PendingPhoto {
  id: string
  file: File
  name: string
  previewUrl: string
}

const schema = z.object({
  targetDate: z.string().trim().min(4, 'Select a target year or date.')
})

type VisionCreateState = z.output<typeof schema>

const state = reactive<VisionCreateState>({
  targetDate: '2026-12-31'
})

const uploadInputRef = ref<HTMLInputElement | null>(null)
const selectedFile = ref<File | null>(null)
const pendingPhotos = ref<PendingPhoto[]>([])
const fileError = ref<string | null>(null)
const submitting = ref(false)

function appendFile(file: File | null | undefined) {
  fileError.value = null
  if (!file) return

  if (!ACCEPTED_TYPES.has(file.type)) {
    fileError.value = 'Only JPG, PNG, or JPEG images are supported.'
    return
  }

  if (file.size > MAX_BYTES) {
    fileError.value = 'Each image must be 5MB or smaller.'
    return
  }

  const previewUrl = import.meta.client ? URL.createObjectURL(file) : ''
  pendingPhotos.value.push({
    id: `photo_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    file,
    name: file.name,
    previewUrl
  })
}

watch(selectedFile, (file) => {
  if (file) {
    appendFile(file)
    selectedFile.value = null
  }
})

function triggerFilePicker() {
  uploadInputRef.value?.click()
}

function handleNativeFileChange(event: Event) {
  const input = event.target as HTMLInputElement
  const files = input.files
  if (files && files.length > 0) {
    Array.from(files).forEach(file => appendFile(file))
  }
  input.value = ''
}

function removePending(id: string) {
  pendingPhotos.value = pendingPhotos.value.filter(item => item.id !== id)
}

function extractYear(raw: string): string {
  const fourDigit = raw.match(/\b(20\d{2})\b/)
  if (fourDigit?.[1]) return fourDigit[1]
  return String(new Date().getFullYear())
}

function formatShortDate(raw: string): string {
  const match = raw.match(/^(\d{4})-(\d{2})-(\d{2})$/)
  if (match) return `${match[3]}/${match[2]}/${match[1]?.slice(2)}`
  return raw
}

async function onSubmit(event: FormSubmitEvent<VisionCreateState>) {
  if (submitting.value) return
  fileError.value = null

  if (pendingPhotos.value.length === 0) {
    fileError.value = 'Please upload at least one photo before saving.'
    return
  }

  submitting.value = true

  try {
    const year = extractYear(event.data.targetDate)
    const dateLabel = formatShortDate(event.data.targetDate)

    for (const photo of pendingPhotos.value) {
      addItem({
        imageUrl: photo.previewUrl,
        title: photo.name.replace(/\.[^.]+$/, ''),
        year,
        dateLabel
      })
    }

    toast.add({
      title: 'Vision Board updated',
      description: `${pendingPhotos.value.length} photo${pendingPhotos.value.length > 1 ? 's' : ''} added for ${year}.`,
      icon: 'i-lucide-check-circle-2',
      color: 'success'
    })

    await navigateTo('/vision-board')
  } finally {
    submitting.value = false
  }
}

const latestFileName = computed(() =>
  pendingPhotos.value.length > 0
    ? pendingPhotos.value.map(p => p.name).join(', ')
    : 'No File Chosen'
)
</script>

<template>
  <div class="mx-auto w-full max-w-xl">
    <PageHeader title="Vision Board" back-to="/vision-board" />

    <section class="rounded-2xl p-1 sm:border sm:border-surface/90 sm:bg-surface/65 sm:p-6 sm:shadow-xs">
      <div
        v-if="fileError"
        role="alert"
        class="mb-4 flex items-start gap-2.5 rounded-lg border border-accent-200 bg-accent-50 px-3.5 py-2.5 text-sm text-accent-700"
      >
        <UIcon name="i-lucide-alert-circle" class="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        <span>{{ fileError }}</span>
      </div>

      <UForm
        :schema="schema"
        :state="state"
        :validate-on="['blur', 'change']"
        class="flex flex-col gap-6"
        @submit="onSubmit"
      >
        <!-- Select Year field matching reference -->
        <UFormField label="Select Year" name="targetDate" required>
          <UInput
            id="vision-target-date"
            v-model="state.targetDate"
            name="targetDate"
            type="date"
            placeholder="DDMMYY"
            trailing-icon="i-lucide-calendar"
            class="w-full"
          />
        </UFormField>

        <!-- Upload Photo header + Upload New button + Dropzone matching reference -->
        <div class="flex flex-col gap-3">
          <div class="flex items-center justify-between gap-2">
            <label for="vision-native-upload" class="text-sm font-medium text-ink">
              Upload Photo
            </label>
            <UButton
              type="button"
              label="Upload New"
              icon="i-lucide-plus-square"
              variant="outline"
              color="neutral"
              size="sm"
              class="rounded-xl border-surface/90 bg-surface/75 text-ink hover:bg-surface"
              @click="triggerFilePicker"
            />
          </div>

          <input
            id="vision-native-upload"
            ref="uploadInputRef"
            type="file"
            accept=".jpg,.jpeg,.png,image/jpeg,image/png"
            multiple
            class="sr-only"
            @change="handleNativeFileChange"
          >

          <UFileUpload
            v-model="selectedFile"
            accept=".jpg,.jpeg,.png,image/jpeg,image/png"
            icon="i-lucide-camera"
            label="Drop your vision photo here"
            description="Formats: JPG, PNG, JPEG — Max 5MB each"
            color="primary"
            variant="area"
            size="lg"
            :preview="false"
            class="min-h-52 w-full"
          />

          <!-- Choose File + status row matching reference -->
          <div class="flex flex-wrap items-center gap-3">
            <UButton
              type="button"
              label="Choose File"
              variant="outline"
              color="primary"
              size="sm"
              class="bg-surface/85"
              @click="triggerFilePicker"
            />
            <span class="min-w-0 flex-1 truncate text-xs text-muted">
              {{ latestFileName }}
            </span>
          </div>

          <!-- Instant preview thumbnails for uploaded files -->
          <div
            v-if="pendingPhotos.length > 0"
            class="mt-1 grid grid-cols-3 gap-2.5 sm:grid-cols-4"
          >
            <div
              v-for="photo in pendingPhotos"
              :key="photo.id"
              class="relative aspect-square overflow-hidden rounded-xl border border-border bg-surface"
            >
              <img
                :src="photo.previewUrl"
                :alt="photo.name"
                class="size-full object-cover"
              >
              <button
                type="button"
                :aria-label="`Remove ${photo.name}`"
                class="absolute top-1 end-1 flex size-7 cursor-pointer items-center justify-center rounded-full bg-ink/75 text-white hover:bg-accent"
                @click="removePending(photo.id)"
              >
                <UIcon name="i-lucide-x" class="size-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <UButton
          type="submit"
          label="Save"
          color="primary"
          block
          :loading="submitting"
          class="h-12 text-base font-semibold shadow-xs"
        />
      </UForm>
    </section>
  </div>
</template>
