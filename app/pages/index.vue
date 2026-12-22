<script setup lang="ts">
definePageMeta({
  layout: 'public'
})
</script>

<template>
  <div>
    <!-- Approved peach gradient hero slot preview (no landing screen built yet) -->
    <section class="bg-peach-gradient border-b border-border">
      <div class="mx-auto w-full max-w-[1440px] px-4 py-10 md:px-6 md:py-14">
        <p class="text-xs font-medium tracking-wide text-ink/75 uppercase">
          Public layout · Hero surface token
        </p>
        <h1 class="text-hero mt-2 max-w-2xl font-bold text-ink">
          GoalShare Foundation
        </h1>
        <p class="mt-3 max-w-xl text-sm text-ink/80 sm:text-base">
          Theme tokens, typography, responsive layouts, navigation shells, and SSR mock auth middleware are ready for review.
        </p>
      </div>
    </section>

    <div class="mx-auto w-full max-w-[1440px] px-4 py-6 md:px-6 md:py-8">
      <FoundationStub
        title="Landing Route Shell"
        layout-name="public"
        description="Placeholder shell for /. Landing hero, sections, and Figma illustrations will be built in the next step."
        show-tokens
      />
    </div>
  </div>
</template>
