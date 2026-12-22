import type { SubscriptionPlan } from '../../shared/types/subscription'

const PLANS: SubscriptionPlan[] = [
  {
    id: 'trial',
    name: '3-Months Free Trial',
    priceLabel: 'Free',
    description: 'Full access for 90 days. Cancel anytime before billing starts.',
    recommended: true
  },
  {
    id: 'monthly',
    name: 'Monthly Plan',
    priceLabel: '$9.99/month',
    description: 'Flexible month-to-month access to all GoalShare tools.'
  },
  {
    id: 'yearly',
    name: 'Yearly Plan',
    priceLabel: '$99/year',
    badge: 'Save 17%',
    description: 'Best value for year-round goal tracking and client growth.'
  }
]

export default defineEventHandler(() => {
  return {
    plans: PLANS
  }
})
