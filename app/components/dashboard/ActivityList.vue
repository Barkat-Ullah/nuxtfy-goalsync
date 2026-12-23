<script setup lang="ts">
import type { DashboardActivityItem } from '#shared/types/dashboard'

withDefaults(
  defineProps<{
    items: DashboardActivityItem[]
    viewAllTo?: string
    showViewAll?: boolean
  }>(),
  {
    viewAllTo: '/analytics',
    showViewAll: false
  }
)
</script>

<template>
  <section aria-label="Recent activity" class="flex flex-col gap-3">
    <div class="flex items-center justify-between gap-2">
      <h2 class="text-lg font-bold tracking-tight text-ink sm:text-xl">
        Recent Activity
      </h2>
      <NuxtLink
        v-if="showViewAll"
        :to="viewAllTo"
        class="text-sm font-medium text-ink/80 transition-colors duration-150 hover:text-brand-600"
      >
        View All
      </NuxtLink>
    </div>

    <ul v-if="items.length > 0" class="flex flex-col gap-3">
      <li v-for="item in items" :key="item.id">
        <NuxtLink
          :to="item.to || '/mission'"
          class="flex items-center gap-3.5 rounded-2xl border border-surface/90 bg-surface/65 px-4 py-3.5 shadow-xs transition-colors duration-150 hover:bg-surface/90"
        >
          <!-- Session completed icon -->
          <span
            v-if="item.kind === 'session'"
            class="flex size-10 shrink-0 items-center justify-center rounded-full bg-success text-white"
            aria-hidden="true"
          >
            <UIcon name="i-lucide-check" class="size-5" />
          </span>

          <!-- Community notification bell with badge -->
          <span
            v-else-if="item.kind === 'community'"
            class="relative flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-600"
            aria-hidden="true"
          >
            <UIcon name="i-lucide-bell" class="size-5" />
            <span
              v-if="item.badgeCount"
              class="absolute -top-0.5 -end-0.5 flex size-4 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-white tabular-nums"
            >
              {{ item.badgeCount }}
            </span>
          </span>

          <!-- Sales target icon -->
          <span
            v-else
            class="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent-100 text-accent"
            aria-hidden="true"
          >
            <UIcon name="i-lucide-target" class="size-5" />
          </span>

          <div class="min-w-0 flex-1">
            <p class="truncate text-sm font-semibold text-ink sm:text-base">
              {{ item.title }}
            </p>
            <p class="mt-0.5 text-xs text-muted">
              {{ item.timeAgo }}
            </p>
          </div>
        </NuxtLink>
      </li>
    </ul>

    <EmptyState
      v-else
      icon="i-lucide-activity"
      title="No recent activity yet"
      description="Your completed client sessions and daily milestones will appear here."
      action-label="Go to Mission"
      action-to="/mission"
    />
  </section>
</template>
