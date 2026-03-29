import { configureStore } from '@reduxjs/toolkit'
import { persistReducer, persistStore } from 'redux-persist'
import authReducer from './slices/authSlice'
import leadsReducer from './slices/leadsSlice'
import customersReducer from './slices/customersSlice'
import contactsReducer from './slices/contactsSlice'
import reportsReducer from './slices/reportsSlice'

function createSessionStorage() {
  if (typeof window === 'undefined') {
    return {
      getItem: async () => null,
      setItem: async () => undefined,
      removeItem: async () => undefined,
    }
  }

  return {
    getItem: async (key) => window.sessionStorage.getItem(key),
    setItem: async (key, value) => window.sessionStorage.setItem(key, value),
    removeItem: async (key) => window.sessionStorage.removeItem(key),
  }
}

const sessionStorage = createSessionStorage()

const authPersistConfig = {
  key: 'auth',
  storage: sessionStorage,
  whitelist: ['user', 'remember'],
}

const store = configureStore({
  reducer: {
    auth: persistReducer(authPersistConfig, authReducer),
    leads: leadsReducer,
    customers: customersReducer,
    contacts: contactsReducer,
    reports: reportsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
})

export const persistor = persistStore(store)

export default store