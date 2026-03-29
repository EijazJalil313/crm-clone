import apiClient from '../apiClient'
import { throwFormattedError } from '../utils/requestHandler'

const RESOURCE = 'leads'

export async function getLeads(params) {
  try {
    const res = await apiClient.get(`/${RESOURCE}`, { params })
    return res.data
  } catch (err) {
    throwFormattedError(err)
  }
}

export async function getLeadById(id) {
  try {
    const res = await apiClient.get(`/${RESOURCE}/${id}`)
    return res.data
  } catch (err) {
    throwFormattedError(err)
  }
}

export async function createLead(payload) {
  try {
    const res = await apiClient.post(`/${RESOURCE}`, payload)
    return res.data
  } catch (err) {
    throwFormattedError(err)
  }
}

export async function updateLead(id, changes) {
  try {
    const res = await apiClient.patch(`/${RESOURCE}/${id}`, changes)
    return res.data
  } catch (err) {
    throwFormattedError(err)
  }
}

export async function deleteLead(id) {
  try {
    const res = await apiClient.delete(`/${RESOURCE}/${id}`)
    return res.data
  } catch (err) {
    throwFormattedError(err)
  }
}
