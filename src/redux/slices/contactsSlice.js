import { createAsyncThunk, createEntityAdapter, createSlice } from '@reduxjs/toolkit'
import * as contactsApi from '../../services/api/contactsApi'

const contactsAdapter = createEntityAdapter({ selectId: (contact) => contact.id })

const initialState = contactsAdapter.getInitialState({
  status: 'idle',
  error: null,
})

export const fetchContacts = createAsyncThunk('contacts/fetchAll', async (params = {}, { rejectWithValue, signal }) => {
  try {
    const data = await contactsApi.getContacts(params, { signal })
    return data
  } catch (err) {
    return rejectWithValue(err.message || 'Network error')
  }
})

export const addContact = createAsyncThunk('contacts/add', async (payload, { rejectWithValue }) => {
  try {
    const data = await contactsApi.createContact(payload)
    return data
  } catch (err) {
    return rejectWithValue(err.message || 'Network error')
  }
})

export const updateContact = createAsyncThunk('contacts/update', async ({ id, changes }, { rejectWithValue }) => {
  try {
    const data = await contactsApi.updateContact(id, changes)
    return data
  } catch (err) {
    return rejectWithValue(err.message || 'Network error')
  }
})

export const deleteContact = createAsyncThunk('contacts/delete', async (id, { rejectWithValue }) => {
  try {
    await contactsApi.deleteContact(id)
    return id
  } catch (err) {
    return rejectWithValue(err.message || 'Network error')
  }
})

const contactsSlice = createSlice({
  name: 'contacts',
  initialState,
  reducers: {},
  extraReducers: (builder) =>
    builder
      .addCase(fetchContacts.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchContacts.fulfilled, (state, action) => {
        state.status = 'succeeded'
        contactsAdapter.setAll(state, action.payload || [])
      })
      .addCase(fetchContacts.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload || action.error.message
      })
      .addCase(addContact.fulfilled, (state, action) => {
        contactsAdapter.addOne(state, action.payload)
      })
      .addCase(addContact.rejected, (state, action) => {
        state.error = action.payload || action.error.message
      })
      .addCase(updateContact.fulfilled, (state, action) => {
        contactsAdapter.upsertOne(state, action.payload)
      })
      .addCase(updateContact.rejected, (state, action) => {
        state.error = action.payload || action.error.message
      })
      .addCase(deleteContact.fulfilled, (state, action) => {
        contactsAdapter.removeOne(state, action.payload)
      })
      .addCase(deleteContact.rejected, (state, action) => {
        state.error = action.payload || action.error.message
      }),
})

export default contactsSlice.reducer

export const {
  selectAll: selectAllContacts,
  selectById: selectContactById,
} = contactsAdapter.getSelectors((state) => state.contacts)

export const selectContactsStatus = (state) => state.contacts.status
export const selectContactsError = (state) => state.contacts.error
