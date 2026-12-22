import { createError, deleteCookie, readBody, setCookie } from 'h3'
import {
  isValidMockPersona,
  MOCK_SESSION_COOKIE_NAME,
  resolveMockSession
} from '../../../shared/utils/mock-auth'

export default defineEventHandler(async (event) => {
  const body = await readBody<{ persona?: unknown }>(event)

  if (!isValidMockPersona(body?.persona)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Invalid mock auth persona'
    })
  }

  if (body.persona === 'guest') {
    deleteCookie(event, MOCK_SESSION_COOKIE_NAME, { path: '/' })
    return resolveMockSession(null)
  }

  setCookie(event, MOCK_SESSION_COOKIE_NAME, body.persona, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7
  })

  return resolveMockSession(body.persona)
})
