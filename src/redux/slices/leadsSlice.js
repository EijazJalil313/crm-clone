import { createSlice, createAsyncThunk, createEntityAdapter } from '@reduxjs/toolkit'
import * as leadsApi from '../../services/api/leadsApi'

const leadsAdapter = createEntityAdapter({ selectId: (lead) => lead.id })
const initialState = leadsAdapter.getInitialState({ status: 'idle', error: null })

export const fetchLeads = createAsyncThunk('leads/fetchAll', async (_, { rejectWithValue }) => {
  try {
    const data = await leadsApi.getLeads()
    return data
  } catch (err) {
    return rejectWithValue(err.message || 'Network error')
  }
})

export const addLead = createAsyncThunk('leads/add', async (lead, { rejectWithValue }) => {
  try {
    const data = await leadsApi.createLead(lead)
    return data
  } catch (err) {
    return rejectWithValue(err.message || 'Network error')
  }
})

export const updateLead = createAsyncThunk('leads/update', async ({ id, changes }, { rejectWithValue }) => {
  try {
    const data = await leadsApi.updateLead(id, changes)
    return data
  } catch (err) {
    return rejectWithValue(err.message || 'Network error')
  }
})

export const deleteLead = createAsyncThunk('leads/delete', async (id, { rejectWithValue }) => {
  try {
    await leadsApi.deleteLead(id)
    return id
  } catch (err) {
    return rejectWithValue(err.message || 'Network error')
  }
})

const leadsSlice = createSlice({
  name: 'leads',
  initialState,
  reducers: {},
  extraReducers: (builder) =>
    builder
      .addCase(fetchLeads.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchLeads.fulfilled, (state, action) => {
        state.status = 'succeeded'
        leadsAdapter.setAll(state, action.payload || [])
      })
      .addCase(fetchLeads.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload || action.error.message
      })
      .addCase(addLead.fulfilled, (state, action) => {
        leadsAdapter.addOne(state, action.payload)
      })
      .addCase(addLead.rejected, (state, action) => {
        state.error = action.payload || action.error.message
      })
      .addCase(updateLead.fulfilled, (state, action) => {
        leadsAdapter.upsertOne(state, action.payload)
      })
      .addCase(updateLead.rejected, (state, action) => {
        state.error = action.payload || action.error.message
      })
      .addCase(deleteLead.fulfilled, (state, action) => {
        leadsAdapter.removeOne(state, action.payload)
      })
      .addCase(deleteLead.rejected, (state, action) => {
        state.error = action.payload || action.error.message
      }),
})

export default leadsSlice.reducer

export const {
  selectAll: selectAllLeads,
  selectById: selectLeadById,
  selectIds: selectLeadIds,
} = leadsAdapter.getSelectors((state) => state.leads)
