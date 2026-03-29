import apiClient from '../apiClient'
import { throwFormattedError } from '../utils/requestHandler'

const CONTACTS = 'contacts'

export async function getContacts(params, options = {}) {
  try {
    const res = await apiClient.get(`/${CONTACTS}`, { params, signal: options.signal })
    return res.data
  } catch (err) {
    throwFormattedError(err)
  }
}

export async function createContact(payload) {
  try {
    const res = await apiClient.post(`/${CONTACTS}`, payload)
    return res.data
  } catch (err) {
    throwFormattedError(err)
  }
}

export async function updateContact(id, changes) {
  try {
    const res = await apiClient.patch(`/${CONTACTS}/${id}`, changes)
    return res.data
  } catch (err) {
    throwFormattedError(err)
  }
}

export async function deleteContact(id) {
  try {
    const res = await apiClient.delete(`/${CONTACTS}/${id}`)
    return res.data
  } catch (err) {
    throwFormattedError(err)
  }
}
