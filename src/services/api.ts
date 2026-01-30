const BASE = process.env.NEXT_PUBLIC_API_URL ?? ''

let getToken: (() => string | null) | null = null

export function setApiTokenGetter(fn: () => string | null) {
  getToken = fn
}

async function request<T>(
  path: string,
  init?: RequestInit & { params?: Record<string, string | number | undefined> }
): Promise<T> {
  const { params, ...opts } = init ?? {}
  const url = new URL(path.startsWith('http') ? path : `${BASE}${path}`)
  if (params) {
    Object.entries(params).forEach(([k, v]) => {
      if (v != null && v !== '') url.searchParams.set(k, String(v))
    })
  }
  const headers = new Headers(opts?.headers)
  if (!headers.has('Content-Type')) headers.set('Content-Type', 'application/json')
  const token = typeof getToken === 'function' ? getToken() : null
  if (token) headers.set('Authorization', `Bearer ${token}`)

  const res = await fetch(url.toString(), {
    ...opts,
    headers,
  })

  if (!res.ok) {
    const errBody = await res.json().catch(() => ({}))
    const err = new Error((errBody as { message?: string }).message ?? res.statusText) as Error & {
      status?: number
      body?: unknown
    }
    err.status = res.status
    err.body = errBody
    throw err
  }

  if (res.headers.get('content-type')?.includes('application/json')) {
    return res.json() as Promise<T>
  }
  return undefined as T
}

export const api = {
  get: <T>(path: string, params?: Record<string, string | number | undefined>) =>
    request<T>(path, { method: 'GET', params }),
  post: <T>(path: string, body?: unknown) =>
    request<T>(path, { method: 'POST', body: body ? JSON.stringify(body) : undefined }),
  put: <T>(path: string, body?: unknown) =>
    request<T>(path, { method: 'PUT', body: body ? JSON.stringify(body) : undefined }),
  patch: <T>(path: string, body?: unknown) =>
    request<T>(path, { method: 'PATCH', body: body ? JSON.stringify(body) : undefined }),
  delete: <T>(path: string) => request<T>(path, { method: 'DELETE' }),
}
