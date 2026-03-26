import React from 'react'
import { NavLink } from 'react-router-dom'
import { Home, Users, FileText, Calendar } from 'lucide-react'

export default function Sidebar() {
    const linkClass = ({ isActive }) => `flex items-center gap-3 px-4 py-2 rounded-md ${isActive ? 'bg-white/10 text-white' : 'text-gray-300 hover:bg-white/5'}`
    return (
        <aside className="w-56 bg-[#0b1020] text-gray-300 min-h-screen p-4 hidden md:block">
            <div className="mb-6 text-white font-bold">NexusCRM</div>
            <nav className="space-y-2">
                <NavLink to="/dashboard" className={linkClass}><Home size={16} /> Dashboard</NavLink>
                <NavLink to="/customers" className={linkClass}><Users size={16} /> Customers</NavLink>
                <NavLink to="/contacts" className={linkClass}><FileText size={16} /> Contacts</NavLink>
                <NavLink to="/reports" className={linkClass}><Calendar size={16} /> Reports</NavLink>
            </nav>
        </aside>
    )
}
