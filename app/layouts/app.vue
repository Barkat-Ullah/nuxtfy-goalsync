<script setup lang="ts">
const toast = useToast()

const mobileDrawerOpen = ref(false)
const sidebarMode = ref<'auto' | 'collapsed' | 'expanded'>('auto')

const sidebarWidthClass = computed(() => {
  if (sidebarMode.value === 'collapsed') return 'lg:w-[72px]'
  if (sidebarMode.value === 'expanded') return 'lg:w-64'
  return 'lg:w-[72px] xl:w-64'
})

const sidebarHeaderAlignClass = computed(() => {
  if (sidebarMode.value === 'collapsed') return 'justify-center px-0'
  if (sidebarMode.value === 'expanded') return 'justify-start px-4'
  return 'lg:justify-center lg:px-0 xl:justify-start xl:px-4'
})

function toggleDesktopSidebar() {
  if (sidebarMode.value === 'auto') {
    const isXl = import.meta.client && window.innerWidth >= 1280
    sidebarMode.value = isXl ? 'collapsed' : 'expanded'
  } else {
    sidebarMode.value = sidebarMode.value === 'expanded' ? 'collapsed' : 'expanded'
  }
}

function handleNewGoal() {
  toast.add({
    title: 'New goal',
    description: 'Goal creation modal/drawer will be connected with the Mission screens.',
    icon: 'i-lucide-target',
    color: 'primary'
  })
}
</script>

<template>
  <div class="bg-app-global flex min-h-dvh text-ink">
    <!-- Desktop collapsible sidebar (1024-1279px icon-only, >=1280px 256px expanded) -->
    <aside
      aria-label="Workspace sidebar"
      class="sticky top-0 hidden h-dvh shrink-0 flex-col border-r border-surface/90 bg-surface/80 transition-[width] duration-200 lg:flex"
      :class="sidebarWidthClass"
    >
      <div
        class="flex h-18 items-center border-b border-border/70"
        :class="sidebarHeaderAlignClass"
      >
        <BrandLogo
          to="/dashboard"
          size="sm"
          class="hidden xl:inline-flex"
          :class="sidebarMode === 'expanded' ? '!inline-flex' : sidebarMode === 'collapsed' ? '!hidden' : ''"
        />
        <BrandLogo
          to="/dashboard"
          size="sm"
          compact
          class="inline-flex xl:hidden"
          :class="sidebarMode === 'collapsed' ? '!inline-flex' : sidebarMode === 'expanded' ? '!hidden' : ''"
        />
      </div>

      <UserSidebarNav :mode="sidebarMode" />
    </aside>

    <!-- Tablet & mobile slide-over sidebar -->
    <USlideover
      v-model:open="mobileDrawerOpen"
      side="left"
      title="GoalShare"
      description="Workspace navigation"
    >
      <template #body>
        <div class="-m-4 flex h-full flex-col sm:-m-6">
          <UserSidebarNav in-drawer @navigate="mobileDrawerOpen = false" />
        </div>
      </template>
    </USlideover>

    <!-- Main column -->
    <div class="flex min-w-0 flex-1 flex-col">
      <UserAppHeader
        @open-drawer="mobileDrawerOpen = true"
        @toggle-sidebar="toggleDesktopSidebar"
        @new-goal="handleNewGoal"
      />

      <main class="min-w-0 flex-1 px-4 pt-3 pb-28 md:px-6 md:py-6 md:pb-8">
        <div class="mx-auto w-full max-w-[1440px] min-w-0">
          <slot />
        </div>
      </main>
    </div>

    <!-- Floating pill bottom tab bar (< 768px) -->
    <MobileBottomNav @new-goal="handleNewGoal" />
  </div>
</template>
