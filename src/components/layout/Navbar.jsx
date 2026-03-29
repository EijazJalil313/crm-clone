import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { logout } from '../../redux/slices/authSlice'
import { useNavigate } from 'react-router-dom'
import { LogOut, Search, Menu } from 'lucide-react'

export default function Navbar({ onMenuClick, showSearch = true, showLogout = true, showBrand = true }) {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const auth = useSelector(s => s.auth)

    const handleLogout = () => {
        dispatch(logout())
        navigate('/')
    }

    return (
        <header className="flex items-center justify-between p-2 bg-transparent border-b border-white/10">
            <div className="flex items-center gap-4">
                <button type="button" onClick={onMenuClick} className="md:hidden p-2 rounded-md text-gray-200" aria-label="Open sidebar">
                    <Menu size={18} />
                </button>
                {showBrand && <div className="text-white font-semibold">NEXUSCRM</div>}
            </div>
            <div className='flex gap-2'>
                {showSearch && (
                    <div className="hidden sm:block relative">
                        <input
                            type="search"
                            placeholder="Search..."
                            className="w-64 bg-transparent placeholder-gray-400 text-sm text-white px-3 py-2 rounded-md pl-10 focus:outline-none"
                            style={{ border: '1px solid rgba(255,255,255,0.06)' }}
                        />
                        <div className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-300 pointer-events-none">
                            <Search size={16} />
                        </div>
                    </div>
                )}
                {showLogout && (
                    <button onClick={handleLogout} className="p-2 rounded-md bg-transparent text-gray-200 flex items-center gap-2" style={{ border: '1px solid rgba(255,255,255,0.06)' }}>
                        <LogOut size={16} />
                        <span className="text-sm">Logout</span>
                    </button>
                )}
            </div>
        </header>
    )
}