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

const { userNavGroups, isRouteActive } = useNavigation()
const { logout } = useAuth()

const labelVisibilityClass = computed(() => {
  if (props.inDrawer || props.mode === 'expanded') return 'inline'
  if (props.mode === 'collapsed') return 'hidden'
  return 'lg:hidden xl:inline'
})

const groupLabelVisibilityClass = computed(() => {
  if (props.inDrawer || props.mode === 'expanded') return 'block'
  if (props.mode === 'collapsed') return 'hidden'
  return 'lg:hidden xl:block'
})

const itemJustifyClass = computed(() => {
  if (props.inDrawer || props.mode === 'expanded') return 'justify-start px-3'
  if (props.mode === 'collapsed') return 'justify-center px-0'
  return 'lg:justify-center lg:px-0 xl:justify-start xl:px-3'
})

function handleSelect() {
  emit('navigate')
}

async function handleLogout() {
  emit('navigate')
  await logout('/login')
}
</script>

<template>
  <nav aria-label="Main navigation" class="flex flex-1 flex-col justify-between gap-4 overflow-y-auto overscroll-contain p-3">
    <div class="flex flex-col gap-5">
      <div v-for="group in userNavGroups" :key="group.id" class="flex flex-col gap-1">
        <p
          v-if="group.label"
          class="px-3 pb-1 text-xs font-medium tracking-wide text-muted uppercase"
          :class="groupLabelVisibilityClass"
        >
          {{ group.label }}
        </p>

        <ul class="flex flex-col gap-1">
          <li v-for="item in group.items" :key="item.to">
            <UTooltip
              :text="item.label"
              :disabled="inDrawer || mode === 'expanded'"
              :content="{ side: 'right' }"
            >
              <NuxtLink
                :to="item.to"
                :aria-current="isRouteActive(item) ? 'page' : undefined"
                class="group relative flex h-10 items-center gap-3 rounded-lg text-sm transition-colors duration-150"
                :class="[
                  itemJustifyClass,
                  isRouteActive(item)
                    ? 'bg-brand-50 font-medium text-brand-600'
                    : 'text-ink hover:bg-page'
                ]"
                @click="handleSelect"
              >
                <span
                  v-if="isRouteActive(item)"
                  class="absolute inset-y-2 start-0 w-1 rounded-e-full bg-brand-500"
                  aria-hidden="true"
                />
                <UIcon
                  :name="item.icon"
                  class="size-5 shrink-0"
                  :class="isRouteActive(item) ? 'text-brand-500' : 'text-muted group-hover:text-ink'"
                  aria-hidden="true"
                />
                <span class="truncate" :class="labelVisibilityClass">
                  {{ item.label }}
                </span>
              </NuxtLink>
            </UTooltip>
          </li>
        </ul>
      </div>
    </div>

    <div class="flex flex-col gap-1 border-t border-border pt-3">
      <UTooltip
        text="Profile"
        :disabled="inDrawer || mode === 'expanded'"
        :content="{ side: 'right' }"
      >
        <NuxtLink
          to="/profile"
          :aria-current="isRouteActive({ to: '/profile' }) ? 'page' : undefined"
          class="group relative flex h-10 items-center gap-3 rounded-lg text-sm transition-colors duration-150"
          :class="[
            itemJustifyClass,
            isRouteActive({ to: '/profile' })
              ? 'bg-brand-50 font-medium text-brand-600'
              : 'text-ink hover:bg-page'
          ]"
          @click="handleSelect"
        >
          <span
            v-if="isRouteActive({ to: '/profile' })"
            class="absolute inset-y-2 start-0 w-1 rounded-e-full bg-brand-500"
            aria-hidden="true"
          />
          <UIcon
            name="i-lucide-user"
            class="size-5 shrink-0"
            :class="isRouteActive({ to: '/profile' }) ? 'text-brand-500' : 'text-muted group-hover:text-ink'"
            aria-hidden="true"
          />
          <span class="truncate" :class="labelVisibilityClass">Profile</span>
        </NuxtLink>
      </UTooltip>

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
