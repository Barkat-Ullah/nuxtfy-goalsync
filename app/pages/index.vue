<script setup lang="ts">
definePageMeta({
  layout: 'public'
})

const { session } = useAuth()

// Show the initial GoalShare logo + orange spinner boot screen on first entry,
// then skip splash if authenticated or reveal the Splash Hero screen for new users.
const hasBooted = useState<boolean>('goalshare:has-booted', () => false)
const splashLoading = useState<boolean>('goalshare:splash-loading', () => false)

const showLoader = ref(!hasBooted.value && !session.value.authenticated)
splashLoading.value = showLoader.value

let bootTimer: ReturnType<typeof setTimeout> | null = null

onMounted(() => {
  if (session.value.authenticated && session.value.user) {
    showLoader.value = false
    splashLoading.value = false
    hasBooted.value = true

    if (session.value.user.role === 'ADMIN') {
      navigateTo('/admin/users', { replace: true })
    } else if (!session.value.user.approved) {
      navigateTo('/onboarding/profile', { replace: true })
    } else {
      navigateTo('/dashboard', { replace: true })
    }
    return
  }

  if (!hasBooted.value) {
    showLoader.value = true
    splashLoading.value = true
    bootTimer = setTimeout(() => {
      showLoader.value = false
      splashLoading.value = false
      hasBooted.value = true
    }, 1400)
  }
})

onBeforeUnmount(() => {
  if (bootTimer) clearTimeout(bootTimer)
  splashLoading.value = false
})

function replayBootLoader() {
  if (bootTimer) clearTimeout(bootTimer)
  showLoader.value = true
  splashLoading.value = true
  bootTimer = setTimeout(() => {
    showLoader.value = false
    splashLoading.value = false
  }, 1400)
}
</script>

<template>
  <!-- Step 1: App Entry Loading Splash (m-logo.png + 8-spoke orange spinner over global-bg.png) -->
  <SplashLoader v-if="showLoader" />

  <!-- Step 2: Splash Hero Screen (splash.png + Playfair italic headline + Next >>) -->
  <section
    v-else
    class="mx-auto flex min-h-dvh w-full max-w-[1440px] items-center px-4 py-8 md:px-6 md:py-12"
  >
    <div class="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
      <!-- Illustration column: top on mobile (exact app order), right on desktop hero -->
      <div class="order-1 flex flex-col items-center lg:order-2 lg:col-span-6">
        <div class="w-full max-w-md lg:max-w-lg">
          <img
            src="/images/splash.png"
            alt="Professionals standing together ready to grow their business"
            width="1572"
            height="857"
            fetchpriority="high"
            class="block w-full object-contain"
          >
          <img
            src="/images/splash.png"
            alt=""
            aria-hidden="true"
            width="1572"
            height="857"
            class="splash-reflection -mt-1 block h-24 w-full object-cover object-bottom sm:h-28 lg:h-32"
          >
        </div>
      </div>

      <!-- Content & CTA column: bottom centered on mobile (exact app order), left on desktop hero -->
      <div class="order-2 flex flex-col items-center text-center lg:order-1 lg:col-span-6 lg:items-start lg:text-left">
        <img
          src="/images/m-logo.png"
          alt="GoalShare"
          width="991"
          height="1332"
          class="mb-6 hidden h-20 w-auto object-contain lg:block"
        >

        <h1 class="font-quote text-hero max-w-lg font-bold text-ink">
          Stay on Top of Your Earnings
        </h1>

        <p class="mt-4 max-w-md text-sm leading-relaxed text-ink/80 sm:text-base">
          See how much you've achieved today, this week, or this month — all at a glance. No more guesswork, only growth.
        </p>

        <div class="mt-8 flex w-full max-w-sm flex-col gap-3 sm:flex-row lg:max-w-md">
          <UButton
            to="/register"
            label="Next >>"
            color="primary"
            size="lg"
            block
            class="h-12 font-semibold shadow-xs sm:flex-1"
          />
          <UButton
            to="/login"
            label="Log in"
            variant="outline"
            color="neutral"
            size="lg"
            block
            class="h-12 border-ink/15 bg-surface/80 text-ink hover:bg-surface sm:w-auto sm:px-6"
          />
        </div>

        <button
          type="button"
          class="mt-5 inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-muted transition-colors duration-150 hover:text-ink"
          @click="replayBootLoader"
        >
          <UIcon name="i-lucide-rotate-ccw" class="size-3.5" aria-hidden="true" />
          Preview loading splash again
        </button>
      </div>
    </div>
  </section>
</template>
