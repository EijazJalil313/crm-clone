import apiClient from '../apiClient'
import { throwFormattedError } from '../utils/requestHandler'

const USERS = 'users'

export async function login(email, password) {
  try {
    const emailTrim = String(email || '').trim().toLowerCase()
    const passwordTrim = String(password || '').trim()

    // Prefer filtered endpoint first
    const res = await apiClient.get(`/${USERS}`, { params: { email: emailTrim } })
    const users = Array.isArray(res.data) ? res.data : []

    const found = users.find((u) => String(u.email || '').trim().toLowerCase() === emailTrim && String(u.password || '') === passwordTrim)
    if (found) return found

    // fallback to full list (json-server may return empty when param mismatch)
    const allRes = await apiClient.get(`/${USERS}`)
    const allUsers = Array.isArray(allRes.data) ? allRes.data : []
    const user = allUsers.find((u) => String(u.email || '').trim().toLowerCase() === emailTrim && String(u.password || '') === passwordTrim)
    return user || null
  } catch (err) {
    throwFormattedError(err)
  }
}

export async function signup(email, password, name) {
  try {
    const emailTrim = String(email || '').trim().toLowerCase()
    const existingRes = await apiClient.get(`/${USERS}`, { params: { email: emailTrim } })
    if (existingRes.data && existingRes.data.length) {
      const err = new Error('User already exists')
      err.code = 'USER_EXISTS'
      throw err
    }
    const createRes = await apiClient.post(`/${USERS}`, { email: emailTrim, password, name })
    return createRes.data
  } catch (err) {
    throwFormattedError(err)
  }
}
