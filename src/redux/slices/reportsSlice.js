import { createAsyncThunk, createEntityAdapter, createSlice } from '@reduxjs/toolkit'
import * as reportsApi from '../../services/api/reportsApi'

const reportsAdapter = createEntityAdapter({ selectId: (report) => report.id })
const initialState = reportsAdapter.getInitialState({
  status: 'idle',
  error: null,
  lastFetchedAt: null,
})

export const fetchReports = createAsyncThunk('reports/fetchAll', async (params = {}, { rejectWithValue, signal }) => {
  try {
    const data = await reportsApi.getReportsSummary(params, { signal })
    return data
  } catch (err) {
    return rejectWithValue(err.message || 'Network error')
  }
})

const reportsSlice = createSlice({
  name: 'reports',
  initialState,
  reducers: {},
  extraReducers: (builder) =>
    builder
      .addCase(fetchReports.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchReports.fulfilled, (state, action) => {
        state.status = 'succeeded'
        reportsAdapter.setAll(state, action.payload || [])
        state.lastFetchedAt = new Date().toISOString()
      })
      .addCase(fetchReports.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload || action.error.message
      }),
})

export default reportsSlice.reducer

export const {
  selectAll: selectAllReports,
  selectById: selectReportById,
} = reportsAdapter.getSelectors((state) => state.reports)

export const selectReportsStatus = (state) => state.reports.status
export const selectReportsError = (state) => state.reports.error
export const selectReportsLastFetchedAt = (state) => state.reports.lastFetchedAt
