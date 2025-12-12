import { appAccessTokenFromStorage, userAccessTokenFromStorage } from '../contexts/AuthContext'

const { REACT_APP_API_URL } = process.env

type AccessTokenTypes = 'USER' | 'APPLICATION'

const buildHeaders = async (tokenType: AccessTokenTypes = 'USER', contentType?: string) => {
  let accessToken =
    tokenType === 'USER' ? userAccessTokenFromStorage() : appAccessTokenFromStorage()
  const headers: Record<string, string> = {
    Authorization: `bearer ${accessToken}`,
  }
  if (!contentType?.includes('form-data')) {
    headers['Content-Type'] = 'application/json'
  }
  return headers
}

const buildUrl = (path: string, url?: string) => `${url ?? REACT_APP_API_URL}${path}`

export const post = async (
  path: string,
  data: Record<string, unknown> | FormData = {},
  tokenType: AccessTokenTypes = 'USER',
  url?: string,
  contentType?: string,
) => {
  return fetch(buildUrl(path, url), {
    body: contentType?.includes('form-data') ? (data as FormData) : JSON.stringify(data),
    method: 'POST',
    headers: await buildHeaders(tokenType, contentType),
  })
}

export const put = async (path: string, data: Record<string, unknown>) => {
  return fetch(buildUrl(path), {
    body: JSON.stringify(data),
    method: 'PUT',
    headers: await buildHeaders(),
  })
}

export const patch = async (path: string, data: Record<string, unknown>) => {
  return fetch(buildUrl(path), {
    body: JSON.stringify(data),
    method: 'PATCH',
    headers: await buildHeaders(),
  })
}

export const get = async (path: string, tokenType: AccessTokenTypes = 'USER', url?: string) => {
  return fetch(buildUrl(path, url), {
    method: 'GET',
    headers: await buildHeaders(tokenType),
  })
}

export const destroy = async (path: string, data: Record<string, unknown>) => {
  return fetch(buildUrl(path), {
    body: JSON.stringify(data),
    method: 'DELETE',
    headers: await buildHeaders(),
  })
}
