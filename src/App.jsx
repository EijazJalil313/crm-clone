import { Provider } from 'react-redux'
import './App.css'
import store, { persistor } from './redux/store'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/login'
import Signup from './pages/signup'
import Dashboard from './pages/dashboard'
import CustomersPage from './pages/customers'
import ContactsPage from './pages/contacts'
import ReportsPage from './pages/reports'
import { useSelector } from 'react-redux'
import { PersistGate } from 'redux-persist/integration/react'

function RequireAuth({ children }) {
  const auth = useSelector((s) => s.auth)
  if (auth?.user) return children
  return <Navigate to="/" replace />
}

function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/dashboard" element={
              <RequireAuth>
                <Dashboard />
              </RequireAuth>
            } />
            <Route path="/customers" element={
              <RequireAuth>
                <CustomersPage />
              </RequireAuth>
            } />
            <Route path="/contacts" element={
              <RequireAuth>
                <ContactsPage />
              </RequireAuth>
            } />
            <Route path="/reports" element={
              <RequireAuth>
                <ReportsPage />
              </RequireAuth>
            } />
          </Routes>
        </BrowserRouter>
      </PersistGate>
    </Provider>
  )
}

export default App