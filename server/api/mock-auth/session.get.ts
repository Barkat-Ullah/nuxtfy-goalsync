import { getCookie } from 'h3'
import { MOCK_SESSION_COOKIE_NAME, resolveMockSession } from '../../../shared/utils/mock-auth'

export default defineEventHandler((event) => {
  const token = getCookie(event, MOCK_SESSION_COOKIE_NAME)
  return resolveMockSession(token)
})
