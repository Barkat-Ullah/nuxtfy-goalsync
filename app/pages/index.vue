<script setup lang="ts">
definePageMeta({
  layout: 'public'
})

const features = [
  {
    icon: 'i-lucide-target',
    title: 'Daily & Yearly Goals',
    description: 'Break down daily, weekly, monthly, and yearly missions with clear priority levels and progress tracking.'
  },
  {
    icon: 'i-lucide-timer',
    title: 'Client & Break Timer',
    description: 'Run live client sessions and break timers that persist across reloads alongside contact and sales counters.'
  },
  {
    icon: 'i-lucide-wallet',
    title: 'Budget & Earnings',
    description: 'Track your monthly budget, income, and expenses in one clean workspace without spreadsheet guesswork.'
  },
  {
    icon: 'i-lucide-layout-grid',
    title: 'Vision Board & Priming',
    description: 'Stay focused with yearly vision boards, priming sessions, and daily motivational nudges.'
  },
  {
    icon: 'i-lucide-users',
    title: 'Community & Messages',
    description: 'Follow peers, join focused groups, and stay accountable through direct and community messaging.'
  }
]
</script>

<template>
  <div>
    <!-- Hero (built from Splash + Intro 1, approved peach gradient) -->
    <section class="bg-peach-gradient border-b border-border">
      <div class="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-8 px-4 py-10 md:grid-cols-12 md:gap-10 md:px-6 md:py-16 lg:py-20">
        <div class="md:col-span-7">
          <div class="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-surface/80 px-3 py-1 text-xs font-medium text-ink">
            <UIcon name="i-lucide-sparkles" class="size-3.5 text-brand-600" aria-hidden="true" />
            First 3 months free · Full access for 90 days
          </div>

          <h1 class="text-hero mt-4 font-bold text-ink">
            Turn Your Schedule into Sales
          </h1>

          <p class="mt-4 max-w-xl text-sm leading-relaxed text-ink/85 sm:text-base">
            Whether you're a barber, beautician, or sales professional — manage clients, track earnings, and grow your business in one app.
          </p>

          <div class="mt-6 flex flex-wrap items-center gap-3">
            <UButton
              to="/register"
              label="Get started free"
              trailing-icon="i-lucide-arrow-right"
              color="primary"
              size="lg"
            />
            <UButton
              to="/login"
              label="Log in"
              variant="outline"
              color="neutral"
              size="lg"
              class="border-ink/15 bg-surface/85 text-ink hover:bg-surface"
            />
          </div>
        </div>

        <div class="md:col-span-5">
          <div class="mx-auto max-w-sm overflow-hidden rounded-2xl border border-ink/10 bg-surface/35 shadow-sm">
            <img
              src="/images/hero-schedule-sales.png"
              alt="Sales professional striding forward with a briefcase"
              width="259"
              height="308"
              fetchpriority="high"
              class="block aspect-[4/4.4] w-full object-contain object-center"
            >
          </div>
        </div>
      </div>
    </section>

    <!-- Second section (built from Intro 2, mirrored 2-column layout) -->
    <section id="how-it-works" class="border-b border-border bg-page">
      <div class="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-8 px-4 py-12 md:grid-cols-12 md:gap-10 md:px-6 md:py-16 lg:py-20">
        <div class="order-2 md:order-1 md:col-span-5">
          <div class="bg-peach-gradient mx-auto max-w-sm overflow-hidden rounded-2xl border border-border shadow-sm">
            <img
              src="/images/feature-team-earnings.png"
              alt="Team of professionals standing together"
              width="259"
              height="285"
              loading="lazy"
              class="block aspect-[4/4.2] w-full object-contain object-center"
            >
          </div>
        </div>

        <div class="order-1 md:order-2 md:col-span-7">
          <p class="text-xs font-medium tracking-wide text-brand-600 uppercase">
            Performance clarity
          </p>
          <h2 class="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Stay on Top of Your Earnings
          </h2>
          <p class="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            See how much you've achieved today, this week, or this month — all at a glance. No more guesswork, only growth.
          </p>

          <ul class="mt-6 flex flex-col gap-3">
            <li class="flex items-start gap-2.5 text-sm text-ink">
              <UIcon name="i-lucide-check-circle-2" class="mt-0.5 size-4 shrink-0 text-success-600" aria-hidden="true" />
              <span>Track client reach, conversations, and closed sales per mission.</span>
            </li>
            <li class="flex items-start gap-2.5 text-sm text-ink">
              <UIcon name="i-lucide-check-circle-2" class="mt-0.5 size-4 shrink-0 text-success-600" aria-hidden="true" />
              <span>Compare weekly targets against completed work in clear charts.</span>
            </li>
            <li class="flex items-start gap-2.5 text-sm text-ink">
              <UIcon name="i-lucide-check-circle-2" class="mt-0.5 size-4 shrink-0 text-success-600" aria-hidden="true" />
              <span>Keep monthly income, expenses, and budget limits visible every day.</span>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Real feature list (structured list, not repetitive identical cards) -->
    <section id="features" class="bg-page">
      <div class="mx-auto w-full max-w-[1440px] px-4 py-12 md:px-6 md:py-16">
        <div class="max-w-xl">
          <p class="text-xs font-medium tracking-wide text-brand-600 uppercase">
            What's inside GoalShare
          </p>
          <h2 class="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Everything you need for daily execution
          </h2>
        </div>

        <ul class="mt-8 divide-y divide-border overflow-hidden rounded-xl border border-border bg-surface shadow-xs">
          <li
            v-for="feature in features"
            :key="feature.title"
            class="flex flex-col gap-3 p-4 sm:flex-row sm:items-start sm:gap-4 sm:p-6"
          >
            <span class="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600" aria-hidden="true">
              <UIcon :name="feature.icon" class="size-5" />
            </span>
            <div class="min-w-0">
              <h3 class="text-base font-bold text-ink">
                {{ feature.title }}
              </h3>
              <p class="mt-1 text-sm text-muted">
                {{ feature.description }}
              </p>
            </div>
          </li>
        </ul>
      </div>
    </section>

    <!-- 3-Month Free Trial note -->
    <section id="trial" class="bg-page pb-14 md:pb-20">
      <div class="mx-auto w-full max-w-[1440px] px-4 md:px-6">
        <div class="flex flex-col justify-between gap-6 rounded-2xl border border-brand-100 bg-brand-50 p-6 sm:p-8 md:flex-row md:items-center lg:p-10">
          <div class="max-w-xl">
            <p class="text-xs font-bold tracking-wide text-brand-600 uppercase">
              Subscriptions
            </p>
            <h2 class="mt-1.5 text-2xl font-bold tracking-tight text-ink">
              Your First 3 Months — On Us!
            </h2>
            <p class="mt-2 text-sm leading-relaxed text-muted">
              Sign up today and enjoy full access for 90 days. Cancel anytime. When you're ready, choose a monthly or yearly plan that fits your business.
            </p>
          </div>

          <div class="flex shrink-0 flex-wrap items-center gap-3">
            <UButton
              to="/register"
              label="Start 3-month free trial"
              color="primary"
              size="lg"
            />
            <UButton
              to="/login"
              label="Log in"
              variant="outline"
              color="neutral"
              size="lg"
              class="bg-surface"
            />
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
