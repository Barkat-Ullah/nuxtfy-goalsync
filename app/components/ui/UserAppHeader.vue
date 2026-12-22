<script setup lang="ts">
const emit = defineEmits<{
  openDrawer: []
  toggleSidebar: []
  newGoal: []
}>()

const { user, logout } = useAuth()

const displayFirstName = computed(() => user.value?.firstName ?? 'there')
const displayName = computed(() => user.value?.name ?? 'GoalShare Member')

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
  <!-- Mobile app header (< 768px): approved peach gradient -->
  <header class="bg-peach-gradient sticky top-0 z-20 border-b border-border px-4 py-3 md:hidden">
    <div class="flex items-center justify-between gap-2">
      <div class="flex min-w-0 items-center gap-2.5">
        <UAvatar :alt="displayName" size="sm" class="shrink-0 bg-surface text-brand-600 ring-1 ring-border" />
        <div class="min-w-0">
          <p class="text-xs font-medium text-ink/75">
            Welcome back
          </p>
          <p class="truncate text-sm font-bold text-ink">
            Hi, {{ displayFirstName }}
          </p>
        </div>
      </div>

      <div class="flex shrink-0 items-center gap-1">
        <UButton
          to="/community"
          icon="i-lucide-users"
          variant="ghost"
          color="neutral"
          aria-label="Community"
          class="size-11 justify-center rounded-lg bg-surface/65 p-0 text-ink hover:bg-surface"
        />
        <UButton
          to="/messages"
          icon="i-lucide-message-square"
          variant="ghost"
          color="neutral"
          aria-label="Messages"
          class="size-11 justify-center rounded-lg bg-surface/65 p-0 text-ink hover:bg-surface"
        />
        <UButton
          icon="i-lucide-menu"
          variant="ghost"
          color="neutral"
          aria-label="Open navigation menu"
          class="size-11 justify-center rounded-lg bg-surface/65 p-0 text-ink hover:bg-surface"
          @click="emit('openDrawer')"
        />
      </div>
    </div>
  </header>

  <!-- Tablet & Desktop top navbar (>= 768px): flat surface -->
  <header class="sticky top-0 z-20 hidden h-16 items-center justify-between gap-4 border-b border-border bg-surface px-6 md:flex">
    <div class="flex min-w-0 items-center gap-3">
      <UButton
        icon="i-lucide-menu"
        variant="ghost"
        color="neutral"
        aria-label="Open navigation menu"
        class="size-10 justify-center p-0 lg:hidden"
        @click="emit('openDrawer')"
      />
      <UButton
        icon="i-lucide-panel-left"
        variant="ghost"
        color="neutral"
        aria-label="Toggle sidebar"
        class="hidden size-10 justify-center p-0 lg:inline-flex"
        @click="emit('toggleSidebar')"
      />

      <div class="min-w-0">
        <p class="truncate text-sm font-semibold text-ink">
          Welcome back, {{ displayFirstName }}
        </p>
        <p class="truncate text-xs text-muted">
          {{ user?.title ?? 'GoalShare Workspace' }}
        </p>
      </div>
    </div>

    <div class="flex shrink-0 items-center gap-2">
      <UButton
        label="New goal"
        icon="i-lucide-plus"
        color="primary"
        @click="emit('newGoal')"
      />

      <UTooltip text="Community">
        <UButton
          to="/community"
          icon="i-lucide-users"
          variant="ghost"
          color="neutral"
          aria-label="Community"
          class="size-10 justify-center p-0"
        />
      </UTooltip>

      <UTooltip text="Messages">
        <UButton
          to="/messages"
          icon="i-lucide-message-square"
          variant="ghost"
          color="neutral"
          aria-label="Messages"
          class="size-10 justify-center p-0"
        />
      </UTooltip>

      <UDropdownMenu :items="accountMenuItems" :content="{ align: 'end' }">
        <button
          type="button"
          aria-label="Open account menu"
          class="flex h-10 cursor-pointer items-center gap-2 rounded-lg px-2 transition-colors duration-150 hover:bg-page"
        >
          <UAvatar :alt="displayName" size="sm" class="bg-brand-100 text-brand-700" />
          <span class="hidden max-w-32 truncate text-sm font-medium text-ink xl:inline">
            {{ displayName }}
          </span>
          <UIcon name="i-lucide-chevron-down" class="size-4 text-muted" aria-hidden="true" />
        </button>
      </UDropdownMenu>
    </div>
  </header>
</template>
