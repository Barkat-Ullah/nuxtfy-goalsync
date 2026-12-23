<script setup lang="ts">
import type { AdminUserRecord } from '#shared/types/admin'

defineProps<{
  user: AdminUserRecord
}>()

const emit = defineEmits<{
  toggleStatus: [user: AdminUserRecord]
  requestDelete: [user: AdminUserRecord]
}>()
</script>

<template>
  <article class="flex flex-col justify-between gap-3 rounded-xl bg-surface px-4 py-3.5 shadow-xs transition-colors duration-150 hover:ring-1 hover:ring-border sm:flex-row sm:items-center sm:px-5">
    <div class="flex min-w-0 items-center gap-3.5">
      <UAvatar
        :alt="user.name"
        size="lg"
        class="size-11 shrink-0 bg-brand-100 text-brand-700"
      />

      <div class="min-w-0">
        <div class="flex flex-wrap items-center gap-2">
          <h2 class="truncate text-sm font-semibold text-ink">
            {{ user.name }}
          </h2>
          <span
            class="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium"
            :class="user.status === 'Active'
              ? 'bg-success-100 text-success-700'
              : 'bg-accent-100 text-accent-700'"
          >
            <span
              class="size-1.5 rounded-full"
              :class="user.status === 'Active' ? 'bg-success-600' : 'bg-accent-600'"
              aria-hidden="true"
            />
            {{ user.status }}
          </span>
        </div>
        <p class="mt-0.5 truncate text-xs text-muted sm:text-sm">
          {{ user.email }}
        </p>
      </div>
    </div>

    <div class="flex shrink-0 items-center justify-end gap-2">
      <UButton
        :to="`/admin/users/${user.id}`"
        label="Edit Profile"
        icon="i-lucide-pencil"
        color="primary"
        size="sm"
        class="h-9 rounded-full px-4 text-xs font-medium"
      />

      <UTooltip :text="user.status === 'Active' ? 'Suspend user' : 'Activate user'">
        <UButton
          type="button"
          :icon="user.status === 'Active' ? 'i-lucide-user-x' : 'i-lucide-user-check'"
          variant="soft"
          color="primary"
          :aria-label="user.status === 'Active' ? `Suspend ${user.name}` : `Activate ${user.name}`"
          class="size-9 justify-center rounded-full bg-brand-50 p-0 text-brand-600 hover:bg-brand-100"
          @click="emit('toggleStatus', user)"
        />
      </UTooltip>

      <UTooltip text="Delete user">
        <UButton
          type="button"
          icon="i-lucide-trash-2"
          variant="soft"
          color="error"
          :aria-label="`Delete ${user.name}`"
          class="size-9 justify-center rounded-full bg-accent-50 p-0 text-accent-600 hover:bg-accent-100"
          @click="emit('requestDelete', user)"
        />
      </UTooltip>
    </div>
  </article>
</template>
