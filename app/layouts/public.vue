<script setup lang="ts">
const { publicNavItems } = useNavigation()
const mobileMenuOpen = ref(false)
</script>

<template>
  <div class="flex min-h-dvh flex-col bg-page text-ink">
    <header class="sticky top-0 z-30 border-b border-border bg-surface">
      <div class="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between gap-2 px-4 md:px-6">
        <BrandLogo to="/" size="sm" />

        <nav aria-label="Primary" class="hidden items-center gap-1 md:flex">
          <NuxtLink
            v-for="item in publicNavItems"
            :key="item.to"
            :to="item.to"
            class="rounded-lg px-3 py-2 text-sm font-medium text-muted transition-colors duration-150 hover:bg-page hover:text-ink"
          >
            {{ item.label }}
          </NuxtLink>
        </nav>

        <div class="flex shrink-0 items-center gap-2">
          <UButton
            to="/login"
            label="Log in"
            variant="ghost"
            color="neutral"
            class="hidden sm:inline-flex"
          />
          <UButton
            to="/register"
            label="Get started"
            color="primary"
            class="px-3 text-xs sm:px-4 sm:text-sm"
          />
          <UButton
            icon="i-lucide-menu"
            variant="ghost"
            color="neutral"
            aria-label="Open navigation menu"
            class="size-11 justify-center p-0 md:hidden"
            @click="mobileMenuOpen = true"
          />
        </div>
      </div>
    </header>

    <USlideover
      v-model:open="mobileMenuOpen"
      side="right"
      title="GoalShare"
      description="Navigation menu"
    >
      <template #body>
        <nav aria-label="Mobile menu" class="flex flex-col gap-2">
          <NuxtLink
            v-for="item in publicNavItems"
            :key="item.to"
            :to="item.to"
            class="flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium text-ink transition-colors duration-150 hover:bg-page"
            @click="mobileMenuOpen = false"
          >
            <UIcon :name="item.icon" class="size-5 text-muted" aria-hidden="true" />
            <span>{{ item.label }}</span>
          </NuxtLink>

          <div class="my-2 border-t border-border" />

          <UButton
            to="/login"
            label="Log in"
            variant="outline"
            color="neutral"
            block
            @click="mobileMenuOpen = false"
          />
          <UButton
            to="/register"
            label="Get started"
            color="primary"
            block
            @click="mobileMenuOpen = false"
          />
        </nav>
      </template>
    </USlideover>

    <main class="min-w-0 flex-1">
      <slot />
    </main>

    <footer class="border-t border-border bg-surface">
      <div class="mx-auto flex w-full max-w-[1440px] flex-col items-start justify-between gap-4 px-4 py-8 sm:flex-row sm:items-center md:px-6">
        <div class="flex flex-col gap-1">
          <BrandLogo to="/" size="sm" />
          <p class="text-xs text-muted">
            Structured goals, client sessions, budget and community for sales professionals.
          </p>
        </div>

        <nav aria-label="Footer" class="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
          <NuxtLink to="/login" class="transition-colors duration-150 hover:text-ink">
            Log in
          </NuxtLink>
          <NuxtLink to="/register" class="transition-colors duration-150 hover:text-ink">
            Register
          </NuxtLink>
          <NuxtLink to="/admin" class="transition-colors duration-150 hover:text-ink">
            Admin
          </NuxtLink>
        </nav>
      </div>
    </footer>
  </div>
</template>
