import apiClient from '../apiClient'
import { throwFormattedError } from '../utils/requestHandler'

const REPORTS = 'reports'
const REPORT_TRENDS = 'reportTrends'

export async function getReportsSummary(params, options = {}) {
  try {
    const res = await apiClient.get(`/${REPORTS}`, { params, signal: options.signal })
    return res.data
  } catch (err) {
    throwFormattedError(err)
  }
}

export async function getReportTrends(params, options = {}) {
  try {
    const res = await apiClient.get(`/${REPORT_TRENDS}`, { params, signal: options.signal })
    return res.data
  } catch (err) {
    throwFormattedError(err)
  }
}
