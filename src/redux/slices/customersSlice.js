import { createSlice, createAsyncThunk, createEntityAdapter } from '@reduxjs/toolkit'
import * as customersApi from '../../services/api/customersApi'

const customersAdapter = createEntityAdapter({ selectId: (c) => c.id })
const initialState = customersAdapter.getInitialState({
  status: 'idle',
  error: null,
  lastFetchedAt: null,
  meta: { page: 1, total: 0 },
})

export const fetchCustomers = createAsyncThunk('customers/fetchAll', async (params = {}, { rejectWithValue, signal }) => {
  try {
    const data = await customersApi.getCustomers(params, { signal })
    return data
  } catch (err) {
    return rejectWithValue(err.message || 'Network error')
  }
})

export const addCustomer = createAsyncThunk('customers/add', async (payload, { rejectWithValue }) => {
  try {
    const data = await customersApi.createCustomer(payload)
    return data
  } catch (err) {
    return rejectWithValue(err.message || 'Network error')
  }
})

export const updateCustomer = createAsyncThunk('customers/update', async ({ id, changes }, { rejectWithValue }) => {
  try {
    const data = await customersApi.updateCustomer(id, changes)
    return data
  } catch (err) {
    return rejectWithValue(err.message || 'Network error')
  }
})

export const deleteCustomer = createAsyncThunk('customers/delete', async (id, { rejectWithValue }) => {
  try {
    await customersApi.deleteCustomer(id)
    return id
  } catch (err) {
    return rejectWithValue(err.message || 'Network error')
  }
})

const customersSlice = createSlice({
  name: 'customers',
  initialState,
  reducers: {},
  extraReducers: (builder) =>
    builder
      .addCase(fetchCustomers.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchCustomers.fulfilled, (state, action) => {
        state.status = 'succeeded'
        const items = action.payload || []
        customersAdapter.setAll(state, items)
        state.meta.total = items.length
        state.lastFetchedAt = new Date().toISOString()
      })
      .addCase(fetchCustomers.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload || action.error.message
      })
      .addCase(addCustomer.fulfilled, (state, action) => {
        customersAdapter.addOne(state, action.payload)
        state.meta.total += 1
      })
      .addCase(addCustomer.rejected, (state, action) => {
        state.error = action.payload || action.error.message
      })
      .addCase(updateCustomer.fulfilled, (state, action) => {
        customersAdapter.upsertOne(state, action.payload)
      })
      .addCase(updateCustomer.rejected, (state, action) => {
        state.error = action.payload || action.error.message
      })
      .addCase(deleteCustomer.fulfilled, (state, action) => {
        customersAdapter.removeOne(state, action.payload)
        state.meta.total = Math.max(0, state.meta.total - 1)
      })
      .addCase(deleteCustomer.rejected, (state, action) => {
        state.error = action.payload || action.error.message
      }),
})

export default customersSlice.reducer

export const {
  selectAll: selectAllCustomers,
  selectById: selectCustomerById,
  selectIds: selectCustomerIds,
} = customersAdapter.getSelectors((state) => state.customers)

export const selectCustomersStatus = (state) => state.customers.status
export const selectCustomersError = (state) => state.customers.error
export const selectCustomersTotal = (state) => state.customers.meta.total
export const selectCustomersLastFetchedAt = (state) => state.customers.lastFetchedAt
