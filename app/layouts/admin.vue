<script setup lang="ts">
const { user, logout } = useAuth()

const drawerOpen = ref(false)
const sidebarMode = ref<'auto' | 'collapsed' | 'expanded'>('auto')

const sidebarWidthClass = computed(() => {
  if (sidebarMode.value === 'collapsed') return 'lg:w-[76px]'
  if (sidebarMode.value === 'expanded') return 'lg:w-64'
  return 'lg:w-[76px] xl:w-64'
})

function toggleDesktopSidebar() {
  if (sidebarMode.value === 'auto') {
    const isXl = import.meta.client && window.innerWidth >= 1280
    sidebarMode.value = isXl ? 'collapsed' : 'expanded'
  } else {
    sidebarMode.value = sidebarMode.value === 'expanded' ? 'collapsed' : 'expanded'
  }
}

const adminAccountMenu = computed(() => [
  [
    {
      label: user.value?.name ?? 'Claire Dawson',
      disabled: true
    }
  ],
  [
    {
      label: 'Log Out',
      icon: 'i-lucide-log-out',
      color: 'error' as const,
      onSelect: () => logout('/admin')
    }
  ]
])

const displayName = computed(() => user.value?.name ?? 'Claire Dawson')
</script>

<template>
  <!-- Distinct Admin Console Layout matching admin-dashboard.png -->
  <div class="min-h-dvh bg-admin-canvas p-3 text-sm text-ink sm:p-5 lg:p-6">
    <div class="mx-auto flex w-full max-w-[1440px] flex-col gap-4 sm:gap-6">
      <!-- Floating white top header bar -->
      <header class="flex h-16 items-center justify-between gap-3 rounded-2xl bg-surface px-4 shadow-xs sm:h-18 sm:px-6">
        <div class="flex min-w-0 items-center gap-3">
          <UButton
            icon="i-lucide-menu"
            variant="ghost"
            color="neutral"
            aria-label="Open admin navigation"
            class="size-10 justify-center p-0 lg:hidden"
            @click="drawerOpen = true"
          />
          <UButton
            icon="i-lucide-panel-left"
            variant="ghost"
            color="neutral"
            aria-label="Toggle admin sidebar"
            class="hidden size-10 justify-center p-0 lg:inline-flex"
            @click="toggleDesktopSidebar"
          />

          <NuxtLink
            to="/admin/users"
            class="inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
            aria-label="GoalShare Admin home"
          >
            <img
              src="/images/m-logo.png"
              alt=""
              aria-hidden="true"
              width="991"
              height="1332"
              class="h-9 w-auto object-contain"
            >
            <span class="text-xl font-bold tracking-tight text-brand-500">
              GoalShare
            </span>
          </NuxtLink>
        </div>

        <div class="flex shrink-0 items-center gap-4">
          <span class="hidden h-7 w-px bg-border sm:block" aria-hidden="true" />

          <UDropdownMenu :items="adminAccountMenu" :content="{ align: 'end' }">
            <button
              type="button"
              aria-label="Open admin account menu"
              class="flex cursor-pointer items-center gap-2 rounded-full p-1 transition-colors duration-150 hover:bg-admin-canvas"
            >
              <UAvatar
                :alt="displayName"
                size="md"
                class="bg-brand-100 text-brand-700 ring-1 ring-border"
              />
            </button>
          </UDropdownMenu>
        </div>
      </header>

      <!-- Slide-over Admin Sidebar (< 1024px) -->
      <USlideover
        v-model:open="drawerOpen"
        side="left"
        title="GoalShare Admin"
        description="Admin navigation"
      >
        <template #body>
          <div class="-m-4 flex h-full flex-col sm:-m-6">
            <AdminSidebarNav in-drawer @navigate="drawerOpen = false" />
          </div>
        </template>
      </USlideover>

      <!-- Floating Sidebar + Main Workspace -->
      <div class="flex min-w-0 items-start gap-6">
        <aside
          aria-label="Admin sidebar"
          class="sticky top-6 hidden min-h-[calc(100dvh-8.5rem)] shrink-0 flex-col rounded-2xl bg-surface shadow-xs transition-[width] duration-200 lg:flex"
          :class="sidebarWidthClass"
        >
          <AdminSidebarNav :mode="sidebarMode" />
        </aside>

        <main class="min-w-0 flex-1">
          <slot />
        </main>
      </div>
    </div>
  </div>
</template>
