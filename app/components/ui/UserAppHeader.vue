<script setup lang="ts">
const emit = defineEmits<{
  openDrawer: []
  toggleSidebar: []
  newGoal: []
}>()

const { user, logout } = useAuth()

const displayName = computed(() => user.value?.name ?? 'Zahirul Piash')

const accountMenuItems = computed(() => [
  [
    {
      label: displayName.value,
      disabled: true
    }
  ],
  [
    {
      label: 'Profile',
      icon: 'i-lucide-user',
      to: '/profile'
    },
    {
      label: 'Budget',
      icon: 'i-lucide-wallet',
      to: '/budget'
    }
  ],
  [
    {
      label: 'Log out',
      icon: 'i-lucide-log-out',
      color: 'error' as const,
      onSelect: () => logout('/login')
    }
  ]
])
</script>

<template>
  <!-- Mobile header (< 768px): exact match to user-dashboardpage.png directly over global-bg.png -->
  <header class="sticky top-0 z-20 px-4 pt-4 pb-2 md:hidden">
    <div class="flex items-center justify-between gap-2">
      <NuxtLink to="/profile" class="flex min-w-0 items-center gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600">
        <UAvatar
          :alt="displayName"
          size="lg"
          class="size-12 shrink-0 bg-surface text-brand-700 ring-2 ring-surface/80"
        />
        <div class="min-w-0">
          <p class="text-xs font-medium text-ink/80">
            Welcome!
          </p>
          <p class="truncate text-lg font-bold tracking-tight text-ink">
            {{ displayName }}
          </p>
        </div>
      </NuxtLink>

      <div class="flex shrink-0 items-center gap-2">
        <UButton
          to="/community"
          icon="i-lucide-users"
          variant="ghost"
          color="neutral"
          aria-label="Community"
          class="size-11 justify-center rounded-full border border-surface/90 bg-surface/65 p-0 text-ink shadow-xs hover:bg-surface"
        />
        <UButton
          to="/messages"
          icon="i-lucide-message-circle"
          variant="ghost"
          color="neutral"
          aria-label="Messages"
          class="size-11 justify-center rounded-full border border-surface/90 bg-surface/65 p-0 text-ink shadow-xs hover:bg-surface"
        />
      </div>
    </div>
  </header>

  <!-- Tablet & Desktop header (>= 768px): harmonious warm translucent top bar matching user-dashboardpage.png -->
  <header class="sticky top-0 z-20 hidden h-18 items-center justify-between gap-4 border-b border-surface/80 bg-surface/60 px-6 md:flex">
    <div class="flex min-w-0 items-center gap-3">
      <UButton
        icon="i-lucide-menu"
        variant="ghost"
        color="neutral"
        aria-label="Open navigation menu"
        class="size-10 justify-center rounded-full border border-surface/80 bg-surface/70 p-0 text-ink hover:bg-surface lg:hidden"
        @click="emit('openDrawer')"
      />
      <UButton
        icon="i-lucide-panel-left"
        variant="ghost"
        color="neutral"
        aria-label="Toggle sidebar"
        class="hidden size-10 justify-center rounded-full border border-surface/80 bg-surface/70 p-0 text-ink hover:bg-surface lg:inline-flex"
        @click="emit('toggleSidebar')"
      />

      <div class="min-w-0">
        <p class="text-xs font-medium text-ink/75">
          Welcome!
        </p>
        <p class="truncate text-base font-bold tracking-tight text-ink">
          {{ displayName }}
        </p>
      </div>
    </div>

    <div class="flex shrink-0 items-center gap-2.5">
      <UButton
        label="New goal"
        icon="i-lucide-plus"
        color="primary"
        class="rounded-full px-4"
        @click="emit('newGoal')"
      />

      <UTooltip text="Community">
        <UButton
          to="/community"
          icon="i-lucide-users"
          variant="ghost"
          color="neutral"
          aria-label="Community"
          class="size-10 justify-center rounded-full border border-surface/90 bg-surface/75 p-0 text-ink hover:bg-surface"
        />
      </UTooltip>

      <UTooltip text="Messages">
        <UButton
          to="/messages"
          icon="i-lucide-message-circle"
          variant="ghost"
          color="neutral"
          aria-label="Messages"
          class="size-10 justify-center rounded-full border border-surface/90 bg-surface/75 p-0 text-ink hover:bg-surface"
        />
      </UTooltip>

      <UDropdownMenu :items="accountMenuItems" :content="{ align: 'end' }">
        <button
          type="button"
          aria-label="Open account menu"
          class="flex h-10 cursor-pointer items-center gap-2 rounded-full border border-surface/90 bg-surface/75 px-2.5 transition-colors duration-150 hover:bg-surface"
        >
          <UAvatar :alt="displayName" size="xs" class="bg-brand-100 text-brand-700" />
          <span class="hidden max-w-32 truncate text-sm font-medium text-ink xl:inline">
            {{ displayName }}
          </span>
          <UIcon name="i-lucide-chevron-down" class="size-4 text-muted" aria-hidden="true" />
        </button>
      </UDropdownMenu>
    </div>
  </header>
</template>
