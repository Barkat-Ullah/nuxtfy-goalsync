<script setup lang="ts">
definePageMeta({
  layout: 'auth'
})

const MAX_BYTES = 5 * 1024 * 1024
const ACCEPTED_TYPES = new Set(['image/jpeg', 'image/png'])

const toast = useToast()
const { draft } = useOnboardingState()

const selectedFile = ref<File | null>(null)
const fileError = ref<string | null>(null)
const submitting = ref(false)

watch(selectedFile, (file) => {
  fileError.value = null

  if (!file) {
    draft.value.photoName = null
    draft.value.photoPreviewUrl = null
    return
  }

  if (!ACCEPTED_TYPES.has(file.type)) {
    fileError.value = 'Please choose a JPG, JPEG, or PNG image.'
    selectedFile.value = null
    return
  }

  if (file.size > MAX_BYTES) {
    fileError.value = 'Image exceeds the 5MB limit. Choose a smaller file.'
    selectedFile.value = null
    return
  }

  draft.value.photoName = file.name
  if (import.meta.client) {
    draft.value.photoPreviewUrl = URL.createObjectURL(file)
  }
})

function removePhoto() {
  selectedFile.value = null
  draft.value.photoName = null
  draft.value.photoPreviewUrl = null
  fileError.value = null
}

async function handleContinue() {
  if (submitting.value) return
  submitting.value = true

  try {
    if (draft.value.photoName) {
      toast.add({
        title: 'Photo added',
        description: `${draft.value.photoName} is ready for your profile.`,
        icon: 'i-lucide-check-circle-2',
        color: 'success'
      })
    }
    await navigateTo('/onboarding/subscription')
  } finally {
    submitting.value = false
  }
}

async function handleSkip() {
  await navigateTo('/onboarding/subscription')
}
</script>

<template>
  <div>
    <OnboardingStepper :current-step="1" />

    <div class="mb-6">
      <h1 class="text-2xl font-bold tracking-tight text-ink">
        Upload Profile Picture
      </h1>
      <p class="mt-1.5 text-sm text-muted">
        Add a clear headshot so clients and community members recognize you.
      </p>
    </div>

    <div
      v-if="fileError"
      role="alert"
      class="mb-4 flex items-start gap-2.5 rounded-lg border border-accent-200 bg-accent-50 px-3.5 py-3 text-sm text-accent-700"
    >
      <UIcon name="i-lucide-alert-circle" class="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      <span>{{ fileError }}</span>
    </div>

    <div class="flex flex-col gap-4">
      <UFormField label="Upload Photo" name="photo">
        <UFileUpload
          v-model="selectedFile"
          accept=".jpg,.jpeg,.png,image/jpeg,image/png"
          icon="i-lucide-camera"
          label="Drop your photo here or click to browse"
          description="Formats: JPG, PNG, JPEG — Max 5MB each"
          color="primary"
          variant="area"
          size="lg"
          :preview="false"
          class="min-h-48 w-full"
        />
      </UFormField>

      <div
        v-if="draft.photoPreviewUrl"
        class="flex items-center justify-between gap-3 rounded-xl border border-border bg-page p-3"
      >
        <div class="flex min-w-0 items-center gap-3">
          <img
            :src="draft.photoPreviewUrl"
            alt="Selected profile picture preview"
            class="size-12 shrink-0 rounded-full border border-border object-cover"
          >
          <div class="min-w-0">
            <p class="truncate text-sm font-medium text-ink">
              {{ draft.photoName }}
            </p>
            <p class="text-xs text-muted">
              Ready to save
            </p>
          </div>
        </div>

        <UButton
          type="button"
          icon="i-lucide-trash-2"
          variant="ghost"
          color="neutral"
          aria-label="Remove selected photo"
          class="size-10 justify-center p-0 text-muted hover:text-accent-600"
          @click="removePhoto"
        />
      </div>

      <p v-else class="text-xs text-muted">
        No file chosen yet. You can also add or update your photo later in Profile.
      </p>

      <div class="mt-2 flex flex-col gap-2.5">
        <UButton
          type="button"
          label="Continue"
          color="primary"
          block
          :loading="submitting"
          class="h-11"
          @click="handleContinue"
        />
        <UButton
          type="button"
          label="Skip"
          variant="ghost"
          color="neutral"
          block
          :disabled="submitting"
          class="h-10 text-muted hover:text-ink"
          @click="handleSkip"
        />
      </div>
    </div>
  </div>
</template>
