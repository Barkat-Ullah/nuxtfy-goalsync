<script setup lang="ts">
const route = useRoute()
const { user, logout } = useAuth()
const { adminNavItems } = useNavigation()

const drawerOpen = ref(false)
const sidebarMode = ref<'auto' | 'collapsed' | 'expanded'>('auto')

const sidebarWidthClass = computed(() => {
  if (sidebarMode.value === 'collapsed') return 'lg:w-[72px]'
  if (sidebarMode.value === 'expanded') return 'lg:w-64'
  return 'lg:w-[72px] xl:w-64'
})

const currentSectionTitle = computed(() => {
  const match = adminNavItems.find(
    item => route.path === item.to || route.path.startsWith(`${item.to}/`)
  )
  return match?.label ?? 'Admin Console'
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
      label: user.value?.name ?? 'Administrator',
      disabled: true
    }
  ],
  [
    {
      label: 'Log out',
      icon: 'i-lucide-log-out',
      color: 'error' as const,
      onSelect: () => logout('/admin')
    }
  ]
])

const displayName = computed(() => user.value?.name ?? 'Admin')
</script>

<template>
  <div class="flex min-h-dvh bg-page text-sm text-ink">
    <!-- White Admin Sidebar (>= 1024px) -->
    <aside
      aria-label="Admin sidebar"
      class="sticky top-0 hidden h-dvh shrink-0 flex-col border-r border-border bg-surface transition-[width] duration-200 lg:flex"
      :class="sidebarWidthClass"
    >
      <div
        class="flex h-14 items-center border-b border-border px-4"
        :class="sidebarMode === 'collapsed' ? 'justify-center px-0' : sidebarMode === 'auto' ? 'lg:justify-center lg:px-0 xl:justify-start xl:px-4' : 'justify-start px-4'"
      >
        <BrandLogo
          to="/admin/users"
          size="sm"
          subtitle="Admin"
          class="hidden xl:inline-flex"
          :class="sidebarMode === 'expanded' ? '!inline-flex' : sidebarMode === 'collapsed' ? '!hidden' : ''"
        />
        <BrandLogo
          to="/admin/users"
          size="sm"
          compact
          class="inline-flex xl:hidden"
          :class="sidebarMode === 'collapsed' ? '!inline-flex' : sidebarMode === 'expanded' ? '!hidden' : ''"
        />
      </div>

      <AdminSidebarNav :mode="sidebarMode" />
    </aside>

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

    <!-- Main column -->
    <div class="flex min-w-0 flex-1 flex-col">
      <!-- Dense Admin Top Bar (56px / h-14) -->
      <header class="sticky top-0 z-20 flex h-14 items-center justify-between gap-3 border-b border-border bg-surface px-4 md:px-6">
        <div class="flex min-w-0 items-center gap-2.5">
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

          <h1 class="truncate text-sm font-semibold text-ink">
            {{ currentSectionTitle }}
          </h1>
        </div>

        <div class="flex shrink-0 items-center gap-2">
          <span class="hidden rounded-md border border-border bg-page px-2 py-0.5 text-xs font-medium text-muted sm:inline-flex">
            Admin
          </span>

          <UDropdownMenu :items="adminAccountMenu" :content="{ align: 'end' }">
            <button
              type="button"
              aria-label="Open admin account menu"
              class="flex h-10 cursor-pointer items-center gap-2 rounded-lg px-2 transition-colors duration-150 hover:bg-page"
            >
              <UAvatar :alt="displayName" size="xs" class="bg-brand-100 text-brand-700" />
              <span class="hidden max-w-36 truncate text-sm font-medium text-ink md:inline">
                {{ displayName }}
              </span>
              <UIcon name="i-lucide-chevron-down" class="size-4 text-muted" aria-hidden="true" />
            </button>
          </UDropdownMenu>
        </div>
      </header>

      <main class="min-w-0 flex-1 px-4 py-4 md:px-6 md:py-5">
        <div class="mx-auto w-full max-w-[1440px] min-w-0">
          <slot />
        </div>
      </main>
    </div>
  </div>
</template>
