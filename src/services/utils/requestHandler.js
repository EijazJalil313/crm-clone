// Centralized request error handling and response formatting
export function formatAxiosError(err) {
  if (!err) return { message: 'Unknown error' }
  if (err.response) {
    const status = err.response.status
    const data = err.response.data
    const message = (data && data.message) || err.response.statusText || 'Request failed'
    return { status, message, data }
  }
  if (err.request) {
    return { message: 'No response received from server' }
  }
  return { message: err.message }
}

export function throwFormattedError(err) {
  const e = formatAxiosError(err)
  const message = e.message || 'Network error'
  const error = new Error(message)
  error.status = e.status
  error.data = e.data
  throw error
}
