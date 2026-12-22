export interface SubscriptionPlan {
  id: 'trial' | 'monthly' | 'yearly'
  name: string
  priceLabel: string
  badge?: string
  description: string
  recommended?: boolean
}
