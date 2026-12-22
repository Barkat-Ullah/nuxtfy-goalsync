<script setup lang="ts">
defineProps<{
  imageSrc: string
  imageAlt: string
  title: string
  description: string
}>()
</script>

<template>
  <section class="rounded-2xl border border-border bg-surface p-6 text-center shadow-xs sm:p-8">
    <div class="bg-peach-gradient mx-auto flex size-44 items-center justify-center overflow-hidden rounded-2xl border border-border p-3">
      <img
        :src="imageSrc"
        :alt="imageAlt"
        width="228"
        height="198"
        class="h-full w-full object-contain"
      >
    </div>

    <h1 class="mt-6 text-2xl font-bold tracking-tight text-brand-500">
      {{ title }}
    </h1>

    <p class="mx-auto mt-2.5 max-w-sm text-sm leading-relaxed text-muted">
      {{ description }}
    </p>

    <div v-if="$slots.details" class="mt-6 text-left">
      <slot name="details" />
    </div>

    <div v-if="$slots.actions" class="mt-6 flex flex-col gap-2.5">
      <slot name="actions" />
    </div>
  </section>
</template>
