<script setup lang="ts">
const route = useRoute()

const isAdminEntry = computed(() => route.path === '/admin')
const isCenteredStatus = computed(() => Boolean(route.meta.authCentered))
const isWideForm = computed(() => Boolean(route.meta.authWide))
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

      <div class="my-auto max-w-md py-6">
        <template v-if="isAdminEntry">
          <h2 class="text-2xl font-bold tracking-tight text-ink">
            GoalShare Administration
          </h2>
          <p class="mt-3 text-sm leading-relaxed text-ink/80">
            Authorized access for user management, approvals, subscriptions, and operational reporting.
          </p>
        </template>

        <template v-else>
          <div class="overflow-hidden rounded-2xl border border-ink/10 bg-surface/40 shadow-sm">
            <img
              src="/images/hero-schedule-sales.png"
              alt="Sales professional moving forward with briefcase"
              width="259"
              height="308"
              class="mx-auto block h-64 w-full object-contain object-center"
            >
          </div>

          <h2 class="mt-6 text-2xl font-bold tracking-tight text-ink xl:text-3xl">
            Turn Your Schedule into Sales
          </h2>
          <p class="mt-2 text-sm leading-relaxed text-ink/80 xl:text-base">
            Whether you're a barber, beautician, or sales professional — manage clients, track earnings, and grow your business in one app.
          </p>
        </template>
      </div>

      <p v-if="!isAdminEntry" class="font-quote text-base text-ink/85">
        “No more guesswork, only growth.”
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
          class="inline-flex min-h-11 items-center rounded-lg px-2 text-sm font-medium text-muted transition-colors duration-150 hover:text-ink"
        >
          Home
        </NuxtLink>
      </header>

      <main class="flex flex-1 items-center justify-center px-4 py-8 sm:px-6 lg:py-12">
        <div
          class="w-full min-w-0"
          :class="isWideForm ? 'max-w-[540px]' : 'max-w-[440px]'"
        >
          <slot />
        </div>
      </main>
    </div>
  </div>
</template>
