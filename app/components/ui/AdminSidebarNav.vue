<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    mode?: 'auto' | 'collapsed' | 'expanded'
    inDrawer?: boolean
  }>(),
  {
    mode: 'auto',
    inDrawer: false
  }
)

const emit = defineEmits<{
  navigate: []
}>()

const { adminNavItems, isRouteActive } = useNavigation()
const { logout } = useAuth()

const labelVisibilityClass = computed(() => {
  if (props.inDrawer || props.mode === 'expanded') return 'inline'
  if (props.mode === 'collapsed') return 'hidden'
  return 'lg:hidden xl:inline'
})

const itemJustifyClass = computed(() => {
  if (props.inDrawer || props.mode === 'expanded') return 'justify-start px-3'
  if (props.mode === 'collapsed') return 'justify-center px-0'
  return 'lg:justify-center lg:px-0 xl:justify-start xl:px-3'
})

async function handleLogout() {
  emit('navigate')
  await logout('/admin')
}
</script>

<template>
  <nav aria-label="Admin navigation" class="flex flex-1 flex-col justify-between gap-4 overflow-y-auto overscroll-contain p-3">
    <ul class="flex flex-col gap-1">
      <li v-for="item in adminNavItems" :key="item.to">
        <UTooltip
          :text="item.label"
          :disabled="inDrawer || mode === 'expanded'"
          :content="{ side: 'right' }"
        >
          <NuxtLink
            :to="item.to"
            :aria-current="isRouteActive(item) ? 'page' : undefined"
            class="group flex h-10 items-center gap-3 rounded-lg text-sm transition-colors duration-150"
            :class="[
              itemJustifyClass,
              isRouteActive(item)
                ? 'bg-brand-600 font-medium text-white shadow-xs'
                : 'text-ink hover:bg-page'
            ]"
            @click="emit('navigate')"
          >
            <UIcon
              :name="item.icon"
              class="size-5 shrink-0"
              :class="isRouteActive(item) ? 'text-white' : 'text-muted group-hover:text-ink'"
              aria-hidden="true"
            />
            <span class="truncate" :class="labelVisibilityClass">
              {{ item.label }}
            </span>
          </NuxtLink>
        </UTooltip>
      </li>
    </ul>

    <div class="border-t border-border pt-3">
      <UTooltip
        text="Log out"
        :disabled="inDrawer || mode === 'expanded'"
        :content="{ side: 'right' }"
      >
        <button
          type="button"
          class="group flex h-10 w-full cursor-pointer items-center gap-3 rounded-lg text-sm text-muted transition-colors duration-150 hover:bg-page hover:text-ink"
          :class="itemJustifyClass"
          @click="handleLogout"
        >
          <UIcon name="i-lucide-log-out" class="size-5 shrink-0 text-muted group-hover:text-ink" aria-hidden="true" />
          <span class="truncate" :class="labelVisibilityClass">Log out</span>
        </button>
      </UTooltip>
    </div>
  </nav>
</template>
