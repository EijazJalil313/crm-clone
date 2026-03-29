import React from 'react'
import { NavLink } from 'react-router-dom'
import { Home, Users, FileText, Calendar, X } from 'lucide-react'
import colors from '../../theme/colors'

export default function Sidebar({ open = true, onClose }) {
    const linkStyle = ({ isActive }) => ({
        backgroundColor: isActive ? colors.app.surfaceElevated : 'transparent',
        color: isActive ? colors.brand.primary : colors.text.secondary,
        borderColor: isActive ? colors.border.strong : 'transparent',
    })
    return (
        <>
            {open && <div className="fixed inset-0 z-30 bg-black/50 md:hidden" onClick={onClose} />}
            <aside
              className={`fixed inset-y-0 left-0 z-40 w-64 min-h-screen p-4 transform transition-transform duration-200 md:static md:translate-x-0 md:w-56 ${open ? 'translate-x-0' : '-translate-x-full'} md:block`}
              style={{ backgroundColor: colors.app.background, color: colors.text.secondary }}
            >
                <div className="mb-6 flex items-center justify-between">
                    <div className="font-bold" style={{ color: colors.brand.primary }}>NexusCRM</div>
                    <button type="button" onClick={onClose} className="md:hidden" style={{ color: colors.text.secondary }} aria-label="Close sidebar">
                        <X size={18} />
                    </button>
                </div>
                <nav className="space-y-2">
                <NavLink to="/dashboard" className="flex items-center gap-3 rounded-md px-4 py-2" style={linkStyle}><Home size={16} /> Dashboard</NavLink>
                <NavLink to="/customers" className="flex items-center gap-3 rounded-md px-4 py-2" style={linkStyle}><Users size={16} /> Customers</NavLink>
                <NavLink to="/contacts" className="flex items-center gap-3 rounded-md px-4 py-2" style={linkStyle}><FileText size={16} /> Contacts</NavLink>
                <NavLink to="/reports" className="flex items-center gap-3 rounded-md px-4 py-2" style={linkStyle}><Calendar size={16} /> Reports</NavLink>
                </nav>
            </aside>
        </>
    )
}