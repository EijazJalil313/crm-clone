import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { logout } from '../redux/slices/authSlice'
import { useNavigate } from 'react-router-dom'
import { LogOut } from 'lucide-react'

export default function Navbar() {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const auth = useSelector(s => s.auth)

    const handleLogout = () => {
        dispatch(logout())
        navigate('/')
    }

    return (
        <header className="flex items-center justify-between p-4 bg-transparent">
            <div className="text-white font-semibold">Crm</div>
            <div className="flex items-center gap-4">
                <div className="text-sm text-gray-300 hidden sm:block">{auth?.user?.name || auth?.user?.email}</div>
                <button onClick={handleLogout} className="p-2 rounded-md bg-white/5 hover:bg-white/10 text-gray-200 flex items-center gap-2">
                    <LogOut size={16} />
                    <span className="text-sm">Logout</span>
                </button>
            </div>
        </header>
    )
}
