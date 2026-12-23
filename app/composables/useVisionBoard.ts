import type { VisionBoardItem } from '#shared/types/vision-board'

export function useVisionBoard() {
  const customItems = useState<VisionBoardItem[]>('goalshare:vision-board-custom', () => [])
  const deletedIds = useState<string[]>('goalshare:vision-board-deleted', () => [])

  function addItem(item: Omit<VisionBoardItem, 'id'>) {
    const created: VisionBoardItem = {
      ...item,
      id: `vb_custom_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`
    }
    customItems.value = [created, ...customItems.value]
    return created
  }

  function removeItem(id: string) {
    if (id.startsWith('vb_custom_')) {
      customItems.value = customItems.value.filter(item => item.id !== id)
    } else if (!deletedIds.value.includes(id)) {
      deletedIds.value = [...deletedIds.value, id]
    }
  }

  function mergeWithApi(apiItems: VisionBoardItem[]): VisionBoardItem[] {
    const visibleApi = apiItems.filter(item => !deletedIds.value.includes(item.id))
    return [...customItems.value, ...visibleApi]
  }

  return {
    customItems,
    deletedIds,
    addItem,
    removeItem,
    mergeWithApi
  }
}
