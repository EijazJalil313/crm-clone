import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { logout } from '../../redux/slices/authSlice'
import { useNavigate } from 'react-router-dom'
import { LogOut, Search, Menu } from 'lucide-react'
import colors from '../../theme/colors'

export default function Navbar({ onMenuClick, showSearch = true, showLogout = true, showBrand = true }) {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const auth = useSelector(s => s.auth)

    const handleLogout = () => {
        dispatch(logout())
        navigate('/')
    }

    return (
        <header className="flex items-center justify-between p-2 bg-transparent" style={{ borderBottom: `1px solid ${colors.border.strong}` }}>
            <div className="flex items-center gap-4">
                <button type="button" onClick={onMenuClick} className="md:hidden p-2 rounded-md" style={{ color: colors.text.secondary }} aria-label="Open sidebar">
                    <Menu size={18} />
                </button>
                {showBrand && <div className="font-semibold" style={{ color: colors.text.primary }}>NEXUSCRM</div>}
            </div>
            <div className='flex gap-2'>
                {showSearch && (
                    <div className="hidden sm:block relative">
                        <input
                            type="search"
                            placeholder="Search..."
                            className="w-64 bg-transparent text-sm px-3 py-2 rounded-md pl-10 focus:outline-none"
                            style={{ border: `1px solid ${colors.border.soft}`, color: colors.text.primary }}
                        />
                        <div className="absolute left-2 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: colors.text.secondary }}>
                            <Search size={16} />
                        </div>
                    </div>
                )}
                {showLogout && (
                    <button onClick={handleLogout} className="p-2 rounded-md bg-transparent flex items-center gap-2" style={{ border: `1px solid ${colors.border.soft}`, color: colors.text.secondary }}>
                        <LogOut size={16} />
                        <span className="text-sm">Logout</span>
                    </button>
                )}
            </div>
        </header>
    )
}