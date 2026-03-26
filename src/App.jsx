import { Provider } from 'react-redux'
import './App.css'
import store from './redux/store'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/login'
import Signup from './pages/signup'
import Dashboard from './pages/dashboard'
import { useSelector } from 'react-redux'

function RequireAuth({ children }) {
  const auth = useSelector((s) => s.auth)
  if (auth?.user) return children
  return <Navigate to="/" replace />
}

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/dashboard" element={
            <RequireAuth>
              <Dashboard />
            </RequireAuth>
          } />
        </Routes>
      </BrowserRouter>
    </Provider>
  )
}

export default App