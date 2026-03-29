import apiClient from '../apiClient'
import { throwFormattedError } from '../utils/requestHandler'

const CUSTOMERS = 'customers'
const MONTHLY = 'monthlyRevenue'
const GROWTH = 'customerGrowth'

export async function getCustomers(params, options = {}) {
  try {
    const res = await apiClient.get(`/${CUSTOMERS}`, { params, signal: options.signal })
    return res.data
  } catch (err) {
    throwFormattedError(err)
  }
}

export async function getMonthlyRevenue() {
  try {
    const res = await apiClient.get(`/${MONTHLY}`)
    return res.data
  } catch (err) {
    throwFormattedError(err)
  }
}

export async function getCustomerGrowth() {
  try {
    const res = await apiClient.get(`/${GROWTH}`)
    return res.data
  } catch (err) {
    throwFormattedError(err)
  }
}

export async function createCustomer(payload) {
  try {
    const res = await apiClient.post(`/customers`, payload)
    return res.data
  } catch (err) {
    throwFormattedError(err)
  }
}

export async function updateCustomer(id, changes) {
  try {
    const res = await apiClient.patch(`/customers/${id}`, changes)
    return res.data
  } catch (err) {
    throwFormattedError(err)
  }
}

export async function deleteCustomer(id) {
  try {
    const res = await apiClient.delete(`/customers/${id}`)
    return res.data
  } catch (err) {
    throwFormattedError(err)
  }
}
