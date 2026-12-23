export type AdminUserStatus = 'Active' | 'Suspended'

export interface AdminUserRecord {
  id: string
  name: string
  email: string
  status: AdminUserStatus
  joinedAt: string
  businessType: string
  city: string
}
