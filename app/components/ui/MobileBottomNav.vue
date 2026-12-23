<script setup lang="ts">
const emit = defineEmits<{
  newGoal: []
}>()

const { mobileTabsLeft, mobileTabsRight, isRouteActive } = useNavigation()
</script>

<template>
  <!-- Floating pill bottom bar matching user-dashboardpage.png -->
  <nav
    aria-label="Mobile navigation"
    class="pointer-events-none fixed inset-x-0 bottom-0 z-30 px-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] md:hidden"
  >
    <div class="pointer-events-auto mx-auto grid h-16 max-w-md grid-cols-5 items-center rounded-full border border-surface bg-surface/90 px-2 shadow-sm">
      <NuxtLink
        v-for="tab in mobileTabsLeft"
        :key="tab.to"
        :to="tab.to"
        :aria-current="isRouteActive(tab) ? 'page' : undefined"
        class="flex min-h-11 flex-col items-center justify-center gap-0.5 rounded-full px-1 text-xs transition-colors duration-150"
        :class="isRouteActive(tab) ? 'font-semibold text-brand-500' : 'text-ink/75 hover:text-ink'"
      >
        <UIcon
          :name="tab.icon"
          class="size-5"
          :class="isRouteActive(tab) ? 'text-brand-500' : 'text-ink/75'"
          aria-hidden="true"
        />
        <span class="truncate">{{ tab.label }}</span>
      </NuxtLink>

      <div class="flex items-center justify-center">
        <button
          type="button"
          aria-label="New goal"
          class="flex size-14 -translate-y-4 cursor-pointer items-center justify-center rounded-full bg-accent text-white shadow-md ring-4 ring-surface/70 transition-colors duration-150 hover:bg-accent-600"
          @click="emit('newGoal')"
        >
          <UIcon name="i-lucide-plus" class="size-7" aria-hidden="true" />
        </button>
      </div>

      <NuxtLink
        v-for="tab in mobileTabsRight"
        :key="tab.to"
        :to="tab.to"
        :aria-current="isRouteActive(tab) ? 'page' : undefined"
        class="flex min-h-11 flex-col items-center justify-center gap-0.5 rounded-full px-1 text-xs transition-colors duration-150"
        :class="isRouteActive(tab) ? 'font-semibold text-brand-500' : 'text-ink/75 hover:text-ink'"
      >
        <UIcon
          :name="tab.icon"
          class="size-5"
          :class="isRouteActive(tab) ? 'text-brand-500' : 'text-ink/75'"
          aria-hidden="true"
        />
        <span class="truncate">{{ tab.label }}</span>
      </NuxtLink>
    </div>
  </nav>
</template>
