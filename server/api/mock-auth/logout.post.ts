import { deleteCookie } from 'h3'
import { MOCK_SESSION_COOKIE_NAME, resolveMockSession } from '../../../shared/utils/mock-auth'

export default defineEventHandler((event) => {
  deleteCookie(event, MOCK_SESSION_COOKIE_NAME, { path: '/' })
  return resolveMockSession(null)
})
