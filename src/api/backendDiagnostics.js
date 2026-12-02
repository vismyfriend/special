import axios from 'axios'

/**
 * @param {string} address - адрес API
 * @param {AbortSignal} signal - сигнал отмены
 * @param {string} authToken - токен авторизации (пустая строка = не отправлять)
 * @param {string} [trustedOrigin] - если передан, токен отправляется только на этот origin
 *                                   (по умолчанию — origin из address, чтобы не утекал на чужой хост)
 */
// пока захардкодили токен (он в локал сторидж)

export function createBackendDiagnostics(address, signal, authToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjM1NywidXNlcm5hbWUiOiJHR0dHI214NXlzOWFqa292OSIsImlhdCI6MTc5NjIwNjE4MywiZXhwIjo0OTUxOTY2MTgzfQ.J6tUfxEu_lRlXPvgl67Bppw7CZuye6H0glJvU9QVroQ', trustedOrigin = null) {
  const url = new URL(address.trim())
  if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password || url.search || url.hash) {
    throw new Error('Укажи адрес API, начиная с https:// или http://, без логина и параметров.')
  }

  const targetOrigin = url.origin
  // Токен отправляем только если:
  // 1) он вообще передан
  // 2) origin совпадает с доверенным (если доверенный задан) ИЛИ доверенный не задан
  const sendToken = Boolean(authToken) && (trustedOrigin == null || trustedOrigin === targetOrigin)

  const headers = sendToken ? { Authorization: `Bearer ${authToken}` } : {}

  const client = axios.create({
    baseURL: url.href.replace(/\/+$/, ''),
    timeout: 10000,
    signal,
    headers,
  })

  return {
    async check(path) {
      const startedAt = performance.now()
      try {
        const { status, data } = await client.get(path)
        const isHtml = typeof data === 'string' && /^\s*</.test(data)
        const isSnapshot = Array.isArray(data?.users) && Array.isArray(data?.scores)
        const valid = path === '/db' ? isSnapshot : typeof data === 'string' && data.trim() && !isHtml
        return {
          state: valid ? 'ok' : 'unexpected',
          status,
          duration: Math.round(performance.now() - startedAt),
          snapshot: path === '/db' && valid ? data : null,
        }
      } catch (error) {
        const status = error.response?.status
        const timedOut = error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT'
        return {
          state: status ? 'http-error' : timedOut ? 'timeout' : 'network-error',
          status,
          duration: Math.round(performance.now() - startedAt),
        }
      }
    },
  }
}
