import { Provider } from 'react-redux'
import './App.css'
import store from './redux/store'
import Login from './pages/login'

function App() {
    return (
        <Provider store={store}>
            <Login />
        </Provider>
    )
}

export default App
