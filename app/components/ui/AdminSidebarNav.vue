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
  if (props.inDrawer || props.mode === 'expanded') return 'justify-start px-3.5'
  if (props.mode === 'collapsed') return 'justify-center px-0'
  return 'lg:justify-center lg:px-0 xl:justify-start xl:px-3.5'
})

async function handleLogout() {
  emit('navigate')
  await logout('/admin')
}
</script>

<template>
  <nav aria-label="Admin navigation" class="flex flex-1 flex-col gap-8 overflow-y-auto overscroll-contain px-4 py-6">
    <ul class="flex flex-col gap-2">
      <li v-for="item in adminNavItems" :key="item.to" class="relative">
        <span
          v-if="isRouteActive(item)"
          class="absolute top-1.5 bottom-1.5 -start-4 w-1 rounded-e-full bg-brand-500"
          aria-hidden="true"
        />
        <UTooltip
          :text="item.label"
          :disabled="inDrawer || mode === 'expanded'"
          :content="{ side: 'right' }"
        >
          <NuxtLink
            :to="item.to"
            :aria-current="isRouteActive(item) ? 'page' : undefined"
            class="group flex h-11 items-center gap-3 rounded-lg text-sm transition-colors duration-150"
            :class="[
              itemJustifyClass,
              isRouteActive(item)
                ? 'bg-brand-600 font-medium text-white shadow-xs'
                : 'font-medium text-ink hover:bg-admin-canvas'
            ]"
            @click="emit('navigate')"
          >
            <UIcon
              :name="item.icon"
              class="size-5 shrink-0"
              :class="isRouteActive(item) ? 'text-white' : 'text-brand-500'"
              aria-hidden="true"
            />
            <span class="truncate" :class="labelVisibilityClass">
              {{ item.label }}
            </span>
          </NuxtLink>
        </UTooltip>
      </li>
    </ul>

    <div>
      <UTooltip
        text="Log Out"
        :disabled="inDrawer || mode === 'expanded'"
        :content="{ side: 'right' }"
      >
        <button
          type="button"
          class="group flex h-11 w-full cursor-pointer items-center gap-3 rounded-lg text-sm font-medium text-brand-600 transition-colors duration-150 hover:bg-brand-50"
          :class="itemJustifyClass"
          @click="handleLogout"
        >
          <UIcon name="i-lucide-log-out" class="size-5 shrink-0 text-brand-500" aria-hidden="true" />
          <span class="truncate" :class="labelVisibilityClass">Log Out</span>
        </button>
      </UTooltip>
    </div>
  </nav>
</template>
