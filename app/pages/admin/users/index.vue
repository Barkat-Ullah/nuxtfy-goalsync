<script setup lang="ts">
import type { AdminUserRecord, AdminUserStatus } from '#shared/types/admin'

definePageMeta({
  layout: 'admin'
})

type FilterTab = 'all' | 'active' | 'suspended'

const toast = useToast()

const { data, status, error, refresh } = await useFetch<{ users: AdminUserRecord[] }>('/api/admin/users')

const users = ref<AdminUserRecord[]>([])
watch(
  () => data.value?.users,
  (list) => {
    if (list) users.value = list.map(item => ({ ...item }))
  },
  { immediate: true }
)

const activeTab = ref<FilterTab>('all')
const searchQuery = ref('')
const deleteTarget = ref<AdminUserRecord | null>(null)
const deleteModalOpen = computed({
  get: () => Boolean(deleteTarget.value),
  set: (val: boolean) => {
    if (!val) deleteTarget.value = null
  }
})

const tabs: Array<{ id: FilterTab, label: string }> = [
  { id: 'all', label: 'All Users' },
  { id: 'active', label: 'Active Users' },
  { id: 'suspended', label: 'Suspended Users' }
]

const filteredUsers = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return users.value.filter((item) => {
    const tabMatch =
      activeTab.value === 'all'
      || (activeTab.value === 'active' && item.status === 'Active')
      || (activeTab.value === 'suspended' && item.status === 'Suspended')

    if (!tabMatch) return false
    if (!q) return true
    return item.name.toLowerCase().includes(q) || item.email.toLowerCase().includes(q)
  })
})

function handleToggleStatus(target: AdminUserRecord) {
  const nextStatus: AdminUserStatus = target.status === 'Active' ? 'Suspended' : 'Active'
  const record = users.value.find(item => item.id === target.id)
  if (record) {
    record.status = nextStatus
    toast.add({
      title: nextStatus === 'Active' ? 'User activated' : 'User suspended',
      description: `${record.name} is now ${nextStatus.toLowerCase()}.`,
      icon: nextStatus === 'Active' ? 'i-lucide-user-check' : 'i-lucide-user-x',
      color: nextStatus === 'Active' ? 'success' : 'primary'
    })
  }
}

function confirmDelete() {
  if (!deleteTarget.value) return
  const removed = deleteTarget.value
  users.value = users.value.filter(item => item.id !== removed.id)
  deleteTarget.value = null
  toast.add({
    title: 'User deleted',
    description: `${removed.name} has been removed from the list.`,
    icon: 'i-lucide-trash-2',
    color: 'error'
  })
}
</script>

<template>
  <div class="flex flex-col gap-5">
    <!-- Title row matching admin-dashboard.png -->
    <div class="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
      <div class="flex items-center gap-2.5">
        <UIcon name="i-lucide-user-cog" class="size-7 text-ink" aria-hidden="true" />
        <h1 class="text-2xl font-bold tracking-tight text-ink">
          User Management
        </h1>
      </div>

      <div class="w-full sm:w-64">
        <UInput
          v-model="searchQuery"
          type="search"
          icon="i-lucide-search"
          placeholder="Search name or email..."
          aria-label="Search users"
          class="w-full"
        />
      </div>
    </div>

    <!-- Underline Filter Tabs matching admin-dashboard.png -->
    <div role="tablist" aria-label="Filter users by status" class="flex flex-wrap items-center gap-6 border-b border-border">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        type="button"
        role="tab"
        :aria-selected="activeTab === tab.id"
        class="relative -mb-px cursor-pointer pb-2.5 text-sm font-medium transition-colors duration-150"
        :class="activeTab === tab.id
          ? 'border-b-2 border-ink text-ink'
          : 'text-muted hover:text-ink'"
        @click="activeTab = tab.id"
      >
        {{ tab.label }}
      </button>
    </div>

    <!-- Loading state -->
    <div v-if="status === 'pending'" class="flex flex-col gap-3" aria-busy="true">
      <USkeleton v-for="n in 6" :key="n" class="h-18 w-full rounded-xl" />
    </div>

    <!-- Error state -->
    <EmptyState
      v-else-if="error"
      icon="i-lucide-wifi-off"
      title="Could not load users"
      description="We were unable to fetch the user directory. Please retry."
      action-label="Retry"
      @action="refresh()"
    />

    <!-- Empty state -->
    <EmptyState
      v-else-if="filteredUsers.length === 0"
      icon="i-lucide-users"
      title="No matching users"
      description="Try clearing your search filter or switching to another status tab."
      action-label="Show All Users"
      @action="activeTab = 'all'; searchQuery = ''"
    />

    <!-- User Rows List matching admin-dashboard.png -->
    <div v-else class="flex flex-col gap-3">
      <AdminUserRow
        v-for="item in filteredUsers"
        :key="item.id"
        :user="item"
        @toggle-status="handleToggleStatus"
        @request-delete="deleteTarget = $event"
      />
    </div>

    <!-- Delete confirmation modal -->
    <UModal
      v-model:open="deleteModalOpen"
      title="Delete user?"
      :description="deleteTarget ? `Remove ${deleteTarget.name} (${deleteTarget.email}) from GoalShare?` : ''"
    >
      <template #footer>
        <div class="flex w-full justify-end gap-2">
          <UButton
            type="button"
            label="Cancel"
            variant="outline"
            color="neutral"
            @click="deleteTarget = null"
          />
          <UButton
            type="button"
            label="Delete"
            color="error"
            @click="confirmDelete"
          />
        </div>
      </template>
    </UModal>
  </div>
</template>
