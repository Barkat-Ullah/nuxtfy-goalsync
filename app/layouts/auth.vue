<script setup lang="ts">
const route = useRoute()

const isAdminEntry = computed(() => route.path === '/admin')
const isCenteredStatus = computed(() => Boolean(route.meta.authCentered))
const isWideForm = computed(() => Boolean(route.meta.authWide))
</script>

<template>
  <!-- Centered Status Layout (/onboarding/pending, /onboarding/approved) over global-bg.png -->
  <div v-if="isCenteredStatus" class="bg-app-global flex min-h-dvh flex-col text-ink">
    <main class="flex flex-1 items-center justify-center px-4 py-8 md:px-6">
      <div class="w-full max-w-[480px] min-w-0">
        <slot />
      </div>
    </main>
  </div>

  <!-- App-faithful Global Background Split Layout (Mobile: full global-bg, Desktop: 2-col split over global-bg) -->
  <div v-else class="bg-app-global min-h-dvh text-ink lg:grid lg:h-dvh lg:grid-cols-2 lg:overflow-hidden">
    <aside
      aria-label="GoalShare brand panel"
      class="hidden flex-col justify-between border-r border-ink/10 p-8 lg:flex xl:p-12"
    >
      <BrandLogo
        :to="isAdminEntry ? '/admin' : '/'"
        size="md"
        :subtitle="isAdminEntry ? 'Admin Portal' : undefined"
      />

      <div class="my-auto max-w-lg py-4">
        <template v-if="isAdminEntry">
          <h2 class="text-2xl font-bold tracking-tight text-ink">
            GoalShare Administration
          </h2>
          <p class="mt-3 text-sm leading-relaxed text-ink/80">
            Authorized access for user management, approvals, subscriptions, and operational reporting.
          </p>
        </template>

        <template v-else>
          <div class="mx-auto flex max-w-md flex-col items-center">
            <img
              src="/images/splash.png"
              alt="GoalShare team of professionals"
              width="1572"
              height="857"
              class="block max-h-[34vh] w-full max-w-sm object-contain"
            >
            <img
              src="/images/splash.png"
              alt=""
              aria-hidden="true"
              width="1572"
              height="857"
              class="splash-reflection -mt-1 block h-16 w-full max-w-sm object-cover object-bottom"
            >
          </div>

          <h2 class="font-quote mt-3 text-center text-3xl font-bold text-ink">
            Stay on Top of Your Earnings
          </h2>
          <p class="mx-auto mt-2 max-w-md text-center text-sm leading-relaxed text-ink/80">
            See how much you've achieved today, this week, or this month — all at a glance. No more guesswork, only growth.
          </p>
        </template>
      </div>

      <p v-if="!isAdminEntry" class="font-quote text-center text-sm text-ink/75">
        “No more guesswork, only growth.”
      </p>
      <p v-else class="text-xs text-ink/70">
        GoalShare Internal Console
      </p>
    </aside>

    <div class="flex min-h-dvh flex-col lg:h-dvh lg:min-h-0">
      <header class="flex h-14 shrink-0 items-center justify-between px-4 sm:px-6 lg:hidden">
        <BrandLogo
          :to="isAdminEntry ? '/admin' : '/'"
          size="sm"
          :subtitle="isAdminEntry ? 'Admin Portal' : undefined"
        />
        <NuxtLink
          v-if="!isAdminEntry"
          to="/"
          class="inline-flex min-h-11 items-center rounded-lg px-2 text-sm font-medium text-ink/75 transition-colors duration-150 hover:text-ink"
        >
          Home
        </NuxtLink>
      </header>

      <main class="flex flex-1 items-center justify-center px-4 py-3 sm:px-6 lg:bg-surface/45 lg:py-6">
        <div
          class="w-full min-w-0 rounded-2xl p-2 sm:p-5 lg:border lg:border-ink/10 lg:bg-surface/85 lg:p-6 lg:shadow-sm"
          :class="isWideForm ? 'max-w-[560px]' : 'max-w-[440px]'"
        >
          <slot />
        </div>
      </main>
    </div>
  </div>
</template>
