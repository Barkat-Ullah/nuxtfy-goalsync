<script setup lang="ts">
definePageMeta({
  layout: 'app'
})

const toast = useToast()

const TOTAL_SECONDS = 300 // 5-minute guided priming session
const isPlaying = ref(false)
const elapsedSeconds = ref(0)
const completing = ref(false)
const completedToday = useState<boolean>('goalshare:priming-completed-today', () => false)

let playbackTimer: ReturnType<typeof setInterval> | null = null

const progressPercent = computed(() =>
  Math.min(100, Math.round((elapsedSeconds.value / TOTAL_SECONDS) * 100))
)

function formatClock(total: number): string {
  const mins = Math.floor(total / 60)
  const secs = total % 60
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}

function stopTimer() {
  if (playbackTimer) {
    clearInterval(playbackTimer)
    playbackTimer = null
  }
}

function togglePlayback() {
  if (isPlaying.value) {
    isPlaying.value = false
    stopTimer()
    return
  }

  if (elapsedSeconds.value >= TOTAL_SECONDS) {
    elapsedSeconds.value = 0
  }

  isPlaying.value = true
  playbackTimer = setInterval(() => {
    elapsedSeconds.value += 1
    if (elapsedSeconds.value >= TOTAL_SECONDS) {
      isPlaying.value = false
      stopTimer()
    }
  }, 1000)
}

function restartSession() {
  stopTimer()
  elapsedSeconds.value = 0
  isPlaying.value = true
  playbackTimer = setInterval(() => {
    elapsedSeconds.value += 1
    if (elapsedSeconds.value >= TOTAL_SECONDS) {
      isPlaying.value = false
      stopTimer()
    }
  }, 1000)
}

async function handleCompleteWatching() {
  if (completing.value) return
  completing.value = true
  isPlaying.value = false
  stopTimer()

  try {
    completedToday.value = true
    toast.add({
      title: 'Priming completed',
      description: 'Your mindset session has been logged for today.',
      icon: 'i-lucide-check-circle-2',
      color: 'success'
    })
  } finally {
    completing.value = false
  }
}

onBeforeUnmount(() => {
  stopTimer()
})
</script>

<template>
  <div class="mx-auto w-full max-w-3xl">
    <PageHeader title="Priming" back-to="/dashboard" />

    <div class="flex flex-col gap-5">
      <!-- 16:9 Priming Media Player matching reference -->
      <section
        aria-label="Priming video player"
        class="relative aspect-video w-full overflow-hidden rounded-2xl border border-surface/90 bg-ink shadow-xs"
      >
        <img
          src="/images/priming-poster.png"
          alt="Guided morning priming sunrise over mountains"
          width="542"
          height="302"
          fetchpriority="high"
          class="size-full object-cover transition-transform duration-200"
          :class="isPlaying ? 'scale-[1.02] brightness-90' : ''"
        >

        <!-- Center play/pause interactive control -->
        <button
          type="button"
          :aria-label="isPlaying ? 'Pause priming video' : 'Play priming video'"
          class="absolute inset-0 flex cursor-pointer items-center justify-center bg-ink/10 transition-colors duration-150 hover:bg-ink/20 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-brand-500"
          @click="togglePlayback"
        >
          <span
            class="flex size-16 items-center justify-center rounded-full border border-surface/80 bg-surface/35 text-white shadow-sm transition-transform duration-150 hover:scale-105 sm:size-18"
            aria-hidden="true"
          >
            <UIcon
              :name="isPlaying ? 'i-lucide-pause' : 'i-lucide-play'"
              class="size-7"
              :class="isPlaying ? '' : 'translate-x-0.5'"
            />
          </span>
        </button>

        <!-- Bottom player progress bar (appears once playing or started) -->
        <div
          v-if="isPlaying || elapsedSeconds > 0"
          class="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-ink/75 px-4 py-2.5 text-xs text-white"
        >
          <button
            type="button"
            :aria-label="isPlaying ? 'Pause' : 'Play'"
            class="cursor-pointer rounded p-1 hover:bg-surface/15"
            @click.stop="togglePlayback"
          >
            <UIcon :name="isPlaying ? 'i-lucide-pause' : 'i-lucide-play'" class="size-4" aria-hidden="true" />
          </button>

          <div class="h-1.5 flex-1 overflow-hidden rounded-full bg-surface/25">
            <div
              class="h-full rounded-full bg-brand-500 transition-[width] duration-200"
              :style="{ width: `${progressPercent}%` }"
            />
          </div>

          <span class="shrink-0 font-medium tabular-nums">
            {{ formatClock(elapsedSeconds) }} / {{ formatClock(TOTAL_SECONDS) }}
          </span>

          <button
            type="button"
            aria-label="Restart priming video"
            class="cursor-pointer rounded p-1 hover:bg-surface/15"
            @click.stop="restartSession"
          >
            <UIcon name="i-lucide-rotate-ccw" class="size-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      <!-- Completed status banner if already marked today -->
      <div
        v-if="completedToday"
        role="status"
        class="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-success-200 bg-success-50 px-4 py-3 text-sm text-success-700"
      >
        <div class="flex items-center gap-2 font-medium">
          <UIcon name="i-lucide-check-circle-2" class="size-5 shrink-0 text-success-600" aria-hidden="true" />
          <span>Today's priming session is marked completed.</span>
        </div>

        <NuxtLink
          to="/dashboard"
          class="text-xs font-semibold text-success-700 underline underline-offset-2 hover:text-success-800"
        >
          Back to Home
        </NuxtLink>
      </div>

      <!-- Primary Completed Watching CTA matching reference -->
      <UButton
        type="button"
        :label="completedToday ? 'Completed Watching ✓' : 'Completed Watching'"
        color="primary"
        block
        :loading="completing"
        class="h-12 text-base font-semibold shadow-xs"
        @click="handleCompleteWatching"
      />
    </div>
  </div>
</template>
