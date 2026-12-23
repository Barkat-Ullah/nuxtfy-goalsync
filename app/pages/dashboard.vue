<script setup lang="ts">
import type { DashboardSummary } from '#shared/types/dashboard'

definePageMeta({
  layout: 'app'
})

const { data, status, error, refresh } = await useFetch<DashboardSummary>('/api/dashboard/summary')
</script>

<template>
  <!-- Loading state matching the responsive layout -->
  <div v-if="status === 'pending'" class="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6" aria-busy="true">
    <div class="flex flex-col gap-5 lg:col-span-7 xl:col-span-8">
      <USkeleton class="h-56 w-full rounded-2xl" />
      <div class="grid grid-cols-2 gap-3 sm:gap-4">
        <USkeleton v-for="n in 2" :key="n" class="h-32 w-full rounded-2xl" />
      </div>
    </div>
    <div class="flex flex-col gap-3 lg:col-span-5 xl:col-span-4">
      <USkeleton class="h-7 w-40 rounded-lg" />
      <USkeleton v-for="n in 4" :key="n" class="h-18 w-full rounded-2xl" />
    </div>
  </div>

  <!-- Error state -->
  <EmptyState
    v-else-if="error || !data"
    icon="i-lucide-wifi-off"
    title="Could not load your dashboard"
    description="Please check your connection and try loading your workspace again."
    action-label="Retry"
    @action="refresh()"
  />

  <!-- User Dashboard matching user-dashboardpage.png across 390, 768, 1280, 1920px -->
  <div v-else class="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
    <div class="flex flex-col gap-5 lg:col-span-7 xl:col-span-8">
      <QuoteBannerCard :quote="data.quote" />
      <QuickLinksRow />
    </div>

    <div class="lg:col-span-5 xl:col-span-4">
      <ActivityList :items="data.activities" />
    </div>
  </div>
</template>
