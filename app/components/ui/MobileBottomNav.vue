<script setup lang="ts">
const emit = defineEmits<{
  newGoal: []
}>()

const { mobileTabsLeft, mobileTabsRight, isRouteActive } = useNavigation()
</script>

<template>
  <nav
    aria-label="Mobile navigation"
    class="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-surface pb-[env(safe-area-inset-bottom)] md:hidden"
  >
    <div class="grid h-16 grid-cols-5 items-center px-1">
      <NuxtLink
        v-for="tab in mobileTabsLeft"
        :key="tab.to"
        :to="tab.to"
        :aria-current="isRouteActive(tab) ? 'page' : undefined"
        class="relative flex min-h-11 flex-col items-center justify-center gap-1 rounded-lg px-1 text-xs transition-colors duration-150"
        :class="isRouteActive(tab) ? 'font-medium text-brand-600' : 'text-muted hover:text-ink'"
      >
        <span
          v-if="isRouteActive(tab)"
          class="absolute top-0 h-0.5 w-6 rounded-full bg-brand-500"
          aria-hidden="true"
        />
        <UIcon
          :name="tab.icon"
          class="size-5"
          :class="isRouteActive(tab) ? 'text-brand-500' : 'text-muted'"
          aria-hidden="true"
        />
        <span class="truncate">{{ tab.label }}</span>
      </NuxtLink>

      <div class="flex items-center justify-center">
        <button
          type="button"
          aria-label="New goal"
          class="flex size-12 -translate-y-2.5 cursor-pointer items-center justify-center rounded-full bg-accent text-white shadow-sm ring-4 ring-surface transition-colors duration-150 hover:bg-accent-600"
          @click="emit('newGoal')"
        >
          <UIcon name="i-lucide-plus" class="size-6" aria-hidden="true" />
        </button>
      </div>

      <NuxtLink
        v-for="tab in mobileTabsRight"
        :key="tab.to"
        :to="tab.to"
        :aria-current="isRouteActive(tab) ? 'page' : undefined"
        class="relative flex min-h-11 flex-col items-center justify-center gap-1 rounded-lg px-1 text-xs transition-colors duration-150"
        :class="isRouteActive(tab) ? 'font-medium text-brand-600' : 'text-muted hover:text-ink'"
      >
        <span
          v-if="isRouteActive(tab)"
          class="absolute top-0 h-0.5 w-6 rounded-full bg-brand-500"
          aria-hidden="true"
        />
        <UIcon
          :name="tab.icon"
          class="size-5"
          :class="isRouteActive(tab) ? 'text-brand-500' : 'text-muted'"
          aria-hidden="true"
        />
        <span class="truncate">{{ tab.label }}</span>
      </NuxtLink>
    </div>
  </nav>
</template>
