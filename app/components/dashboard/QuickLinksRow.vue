<template>
  <section aria-label="Quick links">
    <div class="grid grid-cols-2 gap-3 sm:gap-4">
      <NuxtLink
        to="/vision-board"
        class="group flex flex-col items-center justify-between gap-3 rounded-2xl border border-surface/90 bg-surface/55 px-3 py-4 text-center shadow-xs transition-colors duration-150 hover:bg-surface/80 sm:px-5 sm:py-5"
      >
        <img
          src="/images/vision.png"
          alt=""
          aria-hidden="true"
          class="size-12 object-contain sm:size-15"
        >
        <span class="text-xs font-medium text-ink sm:text-sm">
          Vision Board <span class="text-muted group-hover:text-brand-600" aria-hidden="true">&gt;&gt;</span>
        </span>
      </NuxtLink>

      <NuxtLink
        to="/priming"
        class="group flex flex-col items-center justify-between gap-3 rounded-2xl border border-surface/90 bg-surface/55 px-3 py-4 text-center shadow-xs transition-colors duration-150 hover:bg-surface/80 sm:px-5 sm:py-5"
      >
        <img
          src="/images/priming.png"
          alt=""
          aria-hidden="true"
          class="size-12 object-contain sm:size-15"
        >
        <span class="text-xs font-medium text-ink sm:text-sm">
          Start Priming <span class="text-muted group-hover:text-brand-600" aria-hidden="true">&gt;&gt;</span>
        </span>
      </NuxtLink>
    </div>
  </section>
</template>
