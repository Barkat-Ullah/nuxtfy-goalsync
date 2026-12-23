import type { AdminUserRecord } from '../../../shared/types/admin'

const USERS: AdminUserRecord[] = [
  {
    id: 'usr_esther',
    name: 'Esther Howard',
    email: 'nathan.roberts@example.com',
    status: 'Active',
    joinedAt: '2026-09-12',
    businessType: 'Sales Professional',
    city: 'Austin'
  },
  {
    id: 'usr_cody',
    name: 'Cody Fisher',
    email: 'sara.cruz@example.com',
    status: 'Active',
    joinedAt: '2026-09-18',
    businessType: 'Real Estate',
    city: 'Denver'
  },
  {
    id: 'usr_cameron',
    name: 'Cameron Williamson',
    email: 'debra.holt@example.com',
    status: 'Active',
    joinedAt: '2026-10-02',
    businessType: 'Barber',
    city: 'Seattle'
  },
  {
    id: 'usr_eleanor',
    name: 'Eleanor Pena',
    email: 'jessica.hanson@example.com',
    status: 'Suspended',
    joinedAt: '2026-10-09',
    businessType: 'Beautician',
    city: 'Chicago'
  },
  {
    id: 'usr_devon',
    name: 'Devon Lane',
    email: 'willie.jennings@example.com',
    status: 'Active',
    joinedAt: '2026-10-15',
    businessType: 'Independent Consultant',
    city: 'Boston'
  },
  {
    id: 'usr_wade',
    name: 'Wade Warren',
    email: 'dolores.chambers@example.com',
    status: 'Suspended',
    joinedAt: '2026-10-21',
    businessType: 'Sales Professional',
    city: 'Miami'
  },
  {
    id: 'usr_savannah',
    name: 'Savannah Nguyen',
    email: 'debbie.baker@example.com',
    status: 'Active',
    joinedAt: '2026-11-01',
    businessType: 'Real Estate',
    city: 'Portland'
  },
  {
    id: 'usr_marvin',
    name: 'Marvin McKinney',
    email: 'alma.lawson@example.com',
    status: 'Active',
    joinedAt: '2026-11-08',
    businessType: 'Sales Professional',
    city: 'Atlanta'
  }
]

export default defineEventHandler(() => ({
  users: USERS
}))
