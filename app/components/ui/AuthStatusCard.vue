<script setup lang="ts">
defineProps<{
  imageSrc: string
  imageAlt: string
  title: string
  description: string
}>()
</script>

<template>
  <section class="flex flex-col items-center rounded-2xl px-4 py-6 text-center sm:border sm:border-ink/10 sm:bg-surface/65 sm:p-8 sm:shadow-xs">
    <div class="mx-auto flex h-44 w-44 items-center justify-center sm:h-48 sm:w-48">
      <img
        :src="imageSrc"
        :alt="imageAlt"
        class="max-h-full max-w-full object-contain"
      >
    </div>

    <h1 class="mt-6 text-2xl font-bold tracking-tight text-brand-500">
      {{ title }}
    </h1>

    <p class="mx-auto mt-2.5 max-w-sm text-sm leading-relaxed text-ink/80">
      {{ description }}
    </p>

    <div v-if="$slots.details" class="mt-6 w-full text-left">
      <slot name="details" />
    </div>

    <div v-if="$slots.actions" class="mt-6 flex w-full flex-col gap-2.5">
      <slot name="actions" />
    </div>
  </section>
</template>
