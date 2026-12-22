<script setup lang="ts">
const route = useRoute()

const isAdminEntry = computed(() => route.path === '/admin')
const isCenteredStatus = computed(() => Boolean(route.meta.authCentered))
</script>

<template>
  <div v-if="isCenteredStatus" class="flex min-h-dvh flex-col bg-page text-ink">
    <header class="border-b border-border bg-surface">
      <div class="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between px-4 md:px-6">
        <BrandLogo to="/" size="sm" />
      </div>
    </header>

    <main class="flex flex-1 items-center justify-center px-4 py-10 md:px-6">
      <div class="w-full max-w-[480px] min-w-0">
        <slot />
      </div>
    </main>
  </div>

  <div v-else class="min-h-dvh bg-surface text-ink lg:grid lg:grid-cols-2">
    <aside
      aria-label="GoalShare brand panel"
      class="bg-peach-gradient hidden flex-col justify-between border-r border-border p-10 lg:flex xl:p-14"
    >
      <BrandLogo
        :to="isAdminEntry ? '/admin' : '/'"
        :subtitle="isAdminEntry ? 'Admin Portal' : undefined"
      />

      <div class="my-auto max-w-md py-8">
        <template v-if="isAdminEntry">
          <h1 class="text-2xl font-bold tracking-tight text-ink">
            GoalShare Administration
          </h1>
          <p class="mt-3 text-sm leading-relaxed text-ink/80">
            Authorized access for user management, approvals, subscriptions, and operational reporting.
          </p>
        </template>

        <template v-else>
          <h1 class="text-3xl font-bold tracking-tight text-ink">
            Turn Your Schedule into Sales
          </h1>
          <p class="mt-3 text-base leading-relaxed text-ink/80">
            Plan daily missions, track client sessions, manage your budget, and stay aligned with your community.
          </p>
          <div class="mt-8 rounded-xl border border-ink/10 bg-surface/75 p-5">
            <p class="text-xs font-medium tracking-wide text-muted uppercase">
              Illustration slot
            </p>
            <p class="mt-1 text-sm text-ink">
              Reserved for the Figma brand illustration asset when auth screens are implemented.
            </p>
          </div>
        </template>
      </div>

      <p v-if="!isAdminEntry" class="font-quote text-base text-ink/85">
        “Consistency turns daily habits into measurable results.”
      </p>
      <p v-else class="text-xs text-ink/70">
        GoalShare Internal Console
      </p>
    </aside>

    <div class="flex min-h-dvh flex-col bg-surface">
      <header class="flex h-16 items-center justify-between border-b border-border px-4 sm:px-6 lg:hidden">
        <BrandLogo
          :to="isAdminEntry ? '/admin' : '/'"
          size="sm"
          :subtitle="isAdminEntry ? 'Admin Portal' : undefined"
        />
        <NuxtLink
          v-if="!isAdminEntry"
          to="/"
          class="text-sm font-medium text-muted transition-colors duration-150 hover:text-ink"
        >
          Home
        </NuxtLink>
      </header>

      <main class="flex flex-1 items-center justify-center px-4 py-8 sm:px-6 lg:py-12">
        <div class="w-full max-w-[440px] min-w-0">
          <slot />
        </div>
      </main>
    </div>
  </div>
</template>
