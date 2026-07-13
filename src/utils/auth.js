const TOKEN_KEY = 'satoken'
// Pinia persist 写 token 用这个 key（auth store 的 persist 配置）
const STORE_TOKEN_KEY = 'freshfood-auth'

// 双 key 兜底：优先读 'satoken'（request.js 拦截器直接用），
// 拿不到再从 pinia persist 的 'freshfood-auth' 里解出来。
// 这样无论哪一步先写，都能保证受保护请求头有 token，避免 401 被踢回登录页。
export const getToken = () => {
  const direct = localStorage.getItem(TOKEN_KEY)
  if (direct) return direct
  try {
    const raw = localStorage.getItem(STORE_TOKEN_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    return parsed?.token ?? null
  } catch {
    return null
  }
}
export const setToken = (token) => localStorage.setItem(TOKEN_KEY, token)
export const removeToken = () => {
  localStorage.removeItem(TOKEN_KEY)
  // pinia persist 由 store.clear() 清；但兜底也清一下 persist key
  try {
    const raw = localStorage.getItem(STORE_TOKEN_KEY)
    if (!raw) return
    const parsed = JSON.parse(raw)
    if (parsed?.token) {
      parsed.token = ''
      localStorage.setItem(STORE_TOKEN_KEY, JSON.stringify(parsed))
    }
  } catch { /* 忽略 */ }
}

export const isLoggedIn = () => !!getToken()

// 页面刷新 / 首次打开时，把 pinia persist 里的 token 同步到 request.js 用的 'satoken' key
export const syncTokenFromStore = () => {
  try {
    const raw = localStorage.getItem(STORE_TOKEN_KEY)
    if (!raw) return
    const parsed = JSON.parse(raw)
    const token = parsed?.token
    if (token && !getToken()) setToken(token)
  } catch { /* 忽略 */ }
}
