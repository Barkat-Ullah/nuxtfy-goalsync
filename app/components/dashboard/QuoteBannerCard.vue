<script setup lang="ts">
defineProps<{
  quote: string
}>()
</script>

<template>
  <section
    aria-label="Daily motivation quote"
    class="relative overflow-hidden rounded-2xl border border-surface/90 bg-surface/55 p-5 shadow-xs sm:p-7"
  >
    <div class="grid grid-cols-12 items-center gap-3 sm:gap-6">
      <div class="col-span-7 flex flex-col items-start sm:col-span-7">
        <span
          class="font-serif text-4xl leading-none font-black tracking-tighter text-ink select-none sm:text-5xl"
          aria-hidden="true"
        >
          “
        </span>

        <blockquote class="font-quote mt-1 text-lg leading-snug text-ink sm:text-2xl lg:text-3xl">
          {{ quote }}
        </blockquote>

        <UButton
          to="/nudges"
          label="Set new >>"
          variant="outline"
          color="neutral"
          class="mt-5 h-10 rounded-full border-ink/15 bg-surface/75 px-5 text-sm font-medium text-ink hover:bg-surface sm:h-11 sm:px-6"
        />
      </div>

      <div class="col-span-5 flex items-end justify-end sm:col-span-5">
        <img
          src="/images/Isolation_Mode.png"
          alt="Motivated professional smiling with ideas"
          width="505"
          height="815"
          class="max-h-48 w-auto object-contain sm:max-h-56 lg:max-h-64"
        >
      </div>
    </div>
  </section>
</template>
