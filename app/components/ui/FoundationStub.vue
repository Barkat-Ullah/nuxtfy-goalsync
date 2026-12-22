<script setup lang="ts">
import type { MockAuthPersonaId } from '#shared/types/auth'

const props = withDefaults(
  defineProps<{
    title: string
    layoutName: 'public' | 'auth' | 'app' | 'admin'
    description?: string
    compact?: boolean
    showTokens?: boolean
  }>(),
  {
    description: 'Layout and route shell placeholder. Screen UI will be implemented next.',
    compact: false,
    showTokens: false
  }
)

const route = useRoute()
const { session, switching, switchPersona } = useAuth()

const personas: Array<{ id: MockAuthPersonaId, label: string, hint: string }> = [
  { id: 'guest', label: 'Guest', hint: 'Unauthenticated' },
  { id: 'user_approved', label: 'User (Approved)', hint: 'USER + approved' },
  { id: 'user_pending', label: 'User (Pending)', hint: 'Onboarding only' },
  { id: 'user_expired', label: 'Expired Token', hint: 'Redirects to login' },
  { id: 'admin', label: 'Admin', hint: 'ADMIN role' }
]

const swatches = [
  { name: 'brand-500', swatchClass: 'bg-brand-500', role: 'Logo & active' },
  { name: 'brand-600', swatchClass: 'bg-brand-600', role: 'Primary button' },
  { name: 'brand-100', swatchClass: 'bg-brand-100', role: 'Selected fill' },
  { name: 'brand-50', swatchClass: 'bg-brand-50', role: 'Tinted surface' },
  { name: 'accent', swatchClass: 'bg-accent', role: 'FAB & high priority' },
  { name: 'info', swatchClass: 'bg-info', role: 'Medium & secondary' },
  { name: 'success', swatchClass: 'bg-success', role: 'Completed' },
  { name: 'page', swatchClass: 'bg-page', role: 'App background' }
]

const routeChecks = [
  { label: 'Landing /', to: '/' },
  { label: 'Login /login', to: '/login' },
  { label: 'Onboarding', to: '/onboarding/profile' },
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'Admin Entry', to: '/admin' },
  { label: 'Admin Users', to: '/admin/users' }
]

const statusLabel = computed(() => {
  if (session.value.expired) return 'Expired session'
  if (!session.value.authenticated || !session.value.user) return 'Guest (no cookie)'
  const role = session.value.user.role
  const approval = session.value.user.approved ? 'Approved' : 'Pending approval'
  return `${role} · ${approval}`
})
</script>

<template>
  <div class="flex flex-col gap-6">
    <!-- Header card -->
    <section class="rounded-xl border border-border bg-surface p-4 shadow-xs sm:p-6">
      <div class="flex flex-wrap items-start justify-between gap-3">
        <div class="min-w-0">
          <div class="flex flex-wrap items-center gap-2">
            <span class="inline-flex items-center rounded-md bg-brand-100 px-2 py-0.5 text-xs font-medium text-brand-700">
              Layout: {{ props.layoutName }}
            </span>
            <span class="inline-flex items-center rounded-md border border-border bg-page px-2 py-0.5 font-mono text-xs text-muted">
              {{ route.path }}
            </span>
          </div>

          <h1 class="mt-3 text-xl font-bold tracking-tight text-ink sm:text-2xl">
            {{ props.title }}
          </h1>
          <p class="mt-1 text-sm text-muted">
            {{ props.description }}
          </p>
        </div>

        <span
          class="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-border bg-page px-2.5 py-1 text-xs font-medium text-ink"
        >
          <UIcon name="i-lucide-shield-check" class="size-3.5 text-brand-500" aria-hidden="true" />
          {{ statusLabel }}
        </span>
      </div>

      <p
        v-if="route.query.reason === 'expired'"
        class="mt-4 flex items-center gap-2 rounded-lg border border-accent-200 bg-accent-50 px-3 py-2 text-xs font-medium text-accent-700"
      >
        <UIcon name="i-lucide-alert-circle" class="size-4 shrink-0" aria-hidden="true" />
        Your session expired. Sign in again to continue.
      </p>
    </section>

    <!-- Mock Auth & Middleware Switcher -->
    <section
      class="grid gap-6"
      :class="compact ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-12'"
    >
      <div
        class="rounded-xl border border-border bg-surface p-4 shadow-xs sm:p-6"
        :class="compact ? '' : 'lg:col-span-7'"
      >
        <h2 class="text-base font-bold text-ink">
          Mock auth session (httpOnly cookie)
        </h2>
        <p class="mt-1 text-xs text-muted">
          Switch role and approval state to verify SSR and client route middleware redirects.
        </p>

        <div class="mt-4 flex flex-wrap gap-2">
          <UButton
            v-for="item in personas"
            :key="item.id"
            :label="item.label"
            :color="session.persona === item.id ? 'primary' : 'neutral'"
            :variant="session.persona === item.id ? 'solid' : 'outline'"
            size="sm"
            :loading="switching"
            @click="switchPersona(item.id)"
          />
        </div>
      </div>

      <div
        class="rounded-xl border border-border bg-surface p-4 shadow-xs sm:p-6"
        :class="compact ? '' : 'lg:col-span-5'"
      >
        <h2 class="text-base font-bold text-ink">
          Route guard checks
        </h2>
        <p class="mt-1 text-xs text-muted">
          Navigate across route groups to confirm role and approval guards.
        </p>

        <div class="mt-4 flex flex-wrap gap-2">
          <UButton
            v-for="link in routeChecks"
            :key="link.to"
            :to="link.to"
            :label="link.label"
            variant="outline"
            color="neutral"
            size="sm"
          />
        </div>
      </div>
    </section>

    <!-- Theme tokens & typography check -->
    <section
      v-if="showTokens && !compact"
      class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12"
    >
      <div class="rounded-xl border border-border bg-surface p-4 shadow-xs sm:p-6 lg:col-span-7">
        <h2 class="text-base font-bold text-ink">
          Color tokens
        </h2>
        <div class="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div
            v-for="swatch in swatches"
            :key="swatch.name"
            class="flex flex-col gap-1.5 rounded-lg border border-border p-2.5"
          >
            <div class="h-8 w-full rounded-md border border-border" :class="swatch.swatchClass" />
            <p class="text-xs font-medium text-ink">
              {{ swatch.name }}
            </p>
            <p class="text-xs text-muted">
              {{ swatch.role }}
            </p>
          </div>
        </div>
      </div>

      <div class="rounded-xl border border-border bg-surface p-4 shadow-xs sm:p-6 lg:col-span-5">
        <h2 class="text-base font-bold text-ink">
          Typography &amp; grid
        </h2>
        <div class="mt-4 flex flex-col gap-3">
          <p class="text-2xl font-bold tracking-tight text-ink">
            Space Grotesk 24px Bold
          </p>
          <p class="text-sm font-normal text-muted">
            Default body copy at 14px with warm muted contrast on surface.
          </p>
          <p class="font-quote text-base text-ink">
            “Playfair Display italic reserved strictly for motivational quotes.”
          </p>
          <div class="flex items-center justify-between rounded-lg border border-border bg-page px-3 py-2">
            <span class="text-xs text-muted">Tabular numerals</span>
            <span class="text-sm font-bold text-ink tabular-nums">01:24:08 · 84.5%</span>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
