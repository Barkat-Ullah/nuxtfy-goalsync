<script setup lang="ts">
import type { VisionBoardItem } from '#shared/types/vision-board'

definePageMeta({
  layout: 'app'
})

const toast = useToast()
const { mergeWithApi, removeItem } = useVisionBoard()

const { data, status, error, refresh } = await useFetch<{ items: VisionBoardItem[] }>('/api/vision-board')

const selectedYear = ref<string>('All Years')
const activeIndex = ref<number | null>(null)
const deleteConfirming = ref(false)

const allItems = computed(() => mergeWithApi(data.value?.items ?? []))

const yearOptions = computed(() => {
  const uniqueYears = Array.from(new Set(allItems.value.map(item => item.year))).sort((a, b) => b.localeCompare(a))
  return ['All Years', ...uniqueYears]
})

const filteredItems = computed(() => {
  if (selectedYear.value === 'All Years') return allItems.value
  return allItems.value.filter(item => item.year === selectedYear.value)
})

const previewItem = computed<VisionBoardItem | null>(() => {
  if (activeIndex.value === null) return null
  return filteredItems.value[activeIndex.value] ?? null
})

const previewOpen = computed({
  get: () => previewItem.value !== null,
  set: (val: boolean) => {
    if (!val) {
      activeIndex.value = null
      deleteConfirming.value = false
    }
  }
})

function openGalleryAt(index: number) {
  activeIndex.value = index
  deleteConfirming.value = false
}

function showPrev() {
  if (activeIndex.value === null || filteredItems.value.length <= 1) return
  deleteConfirming.value = false
  activeIndex.value = (activeIndex.value - 1 + filteredItems.value.length) % filteredItems.value.length
}

function showNext() {
  if (activeIndex.value === null || filteredItems.value.length <= 1) return
  deleteConfirming.value = false
  activeIndex.value = (activeIndex.value + 1) % filteredItems.value.length
}

function handleKeydown(event: KeyboardEvent) {
  if (!previewOpen.value) return
  if (event.key === 'ArrowLeft') showPrev()
  else if (event.key === 'ArrowRight') showNext()
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
})

function handleDeletePreview() {
  const target = previewItem.value
  if (!target) return
  removeItem(target.id)
  deleteConfirming.value = false
  if (filteredItems.value.length === 0) {
    activeIndex.value = null
  } else if (activeIndex.value !== null && activeIndex.value >= filteredItems.value.length) {
    activeIndex.value = filteredItems.value.length - 1
  }
  toast.add({
    title: 'Removed from Vision Board',
    description: `${target.title} has been deleted.`,
    icon: 'i-lucide-trash-2',
    color: 'primary'
  })
}
</script>

<template>
  <div>
    <PageHeader title="Vision Board" back-to="/dashboard" />

    <!-- Action row: + Create New + Year filter -->
    <div class="mb-5 flex flex-wrap items-center justify-between gap-3">
      <UButton
        to="/vision-board/create"
        label="Create New"
        icon="i-lucide-plus-square"
        variant="outline"
        color="neutral"
        class="h-10 rounded-xl border-surface/90 bg-surface/70 px-4 text-sm font-medium text-ink shadow-xs hover:bg-surface"
      />

      <div class="flex items-center gap-2">
        <span class="hidden text-xs font-medium text-muted tabular-nums sm:inline">
          {{ filteredItems.length }} {{ filteredItems.length === 1 ? 'photo' : 'photos' }}
        </span>
        <label for="vision-year-filter" class="sr-only">Filter by year</label>
        <USelect
          id="vision-year-filter"
          v-model="selectedYear"
          :items="yearOptions"
          icon="i-lucide-calendar"
          aria-label="Filter vision board by year"
          class="w-36"
        />
      </div>
    </div>

    <!-- Loading state -->
    <div
      v-if="status === 'pending'"
      class="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 xl:grid-cols-5"
      aria-busy="true"
    >
      <USkeleton v-for="n in 8" :key="n" class="aspect-square w-full rounded-xl" />
    </div>

    <!-- Error state -->
    <EmptyState
      v-else-if="error"
      icon="i-lucide-wifi-off"
      title="Could not load your Vision Board"
      description="We couldn't fetch your vision board photos. Please try again."
      action-label="Retry"
      @action="refresh()"
    />

    <!-- Empty state -->
    <EmptyState
      v-else-if="filteredItems.length === 0"
      icon="i-lucide-image-plus"
      title="No vision photos for this year"
      description="Upload photos of the milestones and goals you want to achieve."
      action-label="Create New"
      action-to="/vision-board/create"
    />

    <!-- Compact uniform photo gallery grid -->
    <div
      v-else
      class="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 xl:grid-cols-5"
    >
      <button
        v-for="(item, idx) in filteredItems"
        :key="item.id"
        type="button"
        class="group relative aspect-square w-full cursor-pointer overflow-hidden rounded-xl border border-surface/85 bg-surface/50 text-left shadow-xs transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
        :aria-label="`Open ${item.title} (${item.year}) in gallery`"
        @click="openGalleryAt(idx)"
      >
        <img
          :src="item.imageUrl"
          :alt="item.title"
          loading="lazy"
          class="size-full object-cover transition-transform duration-200 group-hover:scale-105"
        >

        <div class="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-ink/75 via-ink/35 to-transparent px-2.5 pt-6 pb-2 text-white">
          <span class="truncate text-xs font-medium">
            {{ item.title }}
          </span>
          <span class="shrink-0 rounded-full bg-surface/20 px-2 py-0.5 text-[11px] font-medium tabular-nums">
            {{ item.year }}
          </span>
        </div>
      </button>
    </div>

    <!-- Gallery Lightbox Modal with Prev/Next & Thumbnail Strip -->
    <UModal
      v-model:open="previewOpen"
      :title="previewItem?.title || 'Vision Gallery'"
      :description="previewItem ? `Target year ${previewItem.year} · ${(activeIndex ?? 0) + 1} of ${filteredItems.length}` : ''"
    >
      <template #body>
        <div v-if="previewItem" class="flex flex-col gap-3">
          <div class="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-xl border border-border bg-ink/95">
            <img
              :src="previewItem.imageUrl"
              :alt="previewItem.title"
              class="max-h-full max-w-full object-contain"
            >

            <UButton
              v-if="filteredItems.length > 1"
              type="button"
              icon="i-lucide-chevron-left"
              variant="solid"
              color="neutral"
              aria-label="Previous photo"
              class="absolute start-2.5 top-1/2 size-10 -translate-y-1/2 justify-center rounded-full bg-surface/85 p-0 text-ink shadow-sm hover:bg-surface"
              @click="showPrev"
            />
            <UButton
              v-if="filteredItems.length > 1"
              type="button"
              icon="i-lucide-chevron-right"
              variant="solid"
              color="neutral"
              aria-label="Next photo"
              class="absolute end-2.5 top-1/2 size-10 -translate-y-1/2 justify-center rounded-full bg-surface/85 p-0 text-ink shadow-sm hover:bg-surface"
              @click="showNext"
            />
          </div>

          <!-- Thumbnail navigation strip -->
          <div v-if="filteredItems.length > 1" class="flex gap-2 overflow-x-auto pb-1">
            <button
              v-for="(thumb, idx) in filteredItems"
              :key="thumb.id"
              type="button"
              :aria-label="`Jump to ${thumb.title}`"
              class="size-13 shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 transition-opacity duration-150"
              :class="idx === activeIndex
                ? 'border-brand-500 opacity-100'
                : 'border-transparent opacity-60 hover:opacity-90'"
              @click="openGalleryAt(idx)"
            >
              <img :src="thumb.imageUrl" :alt="thumb.title" class="size-full object-cover">
            </button>
          </div>
        </div>
      </template>

      <template #footer>
        <div class="flex w-full items-center justify-between gap-2">
          <template v-if="deleteConfirming">
            <span class="text-xs font-medium text-accent-700">Delete this photo?</span>
            <div class="flex items-center gap-2">
              <UButton
                type="button"
                label="Cancel"
                variant="outline"
                color="neutral"
                size="sm"
                @click="deleteConfirming = false"
              />
              <UButton
                type="button"
                label="Confirm Delete"
                color="error"
                size="sm"
                @click="handleDeletePreview"
              />
            </div>
          </template>

          <template v-else>
            <UButton
              type="button"
              label="Delete"
              icon="i-lucide-trash-2"
              variant="ghost"
              color="error"
              size="sm"
              @click="deleteConfirming = true"
            />
            <UButton
              type="button"
              label="Close"
              color="primary"
              size="sm"
              @click="previewOpen = false"
            />
          </template>
        </div>
      </template>
    </UModal>
  </div>
</template>
