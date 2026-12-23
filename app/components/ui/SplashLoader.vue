<script setup lang="ts">
withDefaults(
  defineProps<{
    label?: string
  }>(),
  {
    label: 'Loading GoalShare'
  }
)

const spokes = [
  { angle: 0, opacity: 'opacity-100' },
  { angle: 45, opacity: 'opacity-90' },
  { angle: 90, opacity: 'opacity-75' },
  { angle: 135, opacity: 'opacity-65' },
  { angle: 180, opacity: 'opacity-50' },
  { angle: 225, opacity: 'opacity-40' },
  { angle: 270, opacity: 'opacity-30' },
  { angle: 315, opacity: 'opacity-20' }
]
</script>

<template>
  <section
    class="bg-app-global flex min-h-dvh w-full flex-col items-center justify-center px-6 py-12"
    role="status"
    aria-live="polite"
    :aria-label="label"
  >
    <div class="flex flex-col items-center">
      <img
        src="/images/m-logo.png"
        alt="GoalShare"
        width="991"
        height="1332"
        fetchpriority="high"
        class="h-44 w-auto object-contain sm:h-52 md:h-56"
      >

      <div class="mt-14 sm:mt-16" aria-hidden="true">
        <svg
          viewBox="0 0 64 64"
          class="goalshare-spinner size-12 text-brand-500 sm:size-14"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            v-for="spoke in spokes"
            :key="spoke.angle"
            x="29.5"
            y="4"
            width="5"
            height="14"
            rx="2.5"
            fill="currentColor"
            :class="spoke.opacity"
            :transform="`rotate(${spoke.angle} 32 32)`"
          />
        </svg>
      </div>

      <span class="sr-only">{{ label }}</span>
    </div>
  </section>
</template>
