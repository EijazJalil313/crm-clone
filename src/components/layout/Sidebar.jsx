import React from 'react'
import { NavLink } from 'react-router-dom'
import { Home, Users, FileText, Calendar, X } from 'lucide-react'

export default function Sidebar({ open = true, onClose }) {
    const linkClass = ({ isActive }) => `flex items-center gap-3 px-4 py-2 rounded-md ${isActive ? 'bg-[#08142e] text-[#3679e3]' : 'text-gray-300 hover:bg-[#08142e] hover:text-[#3679e3] focus:bg-[#08142e] focus:text-[#3679e3]'} `
    return (
        <>
            {open && <div className="fixed inset-0 z-30 bg-black/50 md:hidden" onClick={onClose} />}
            <aside className={`fixed inset-y-0 left-0 z-40 w-64 bg-[#020817] text-gray-300 min-h-screen p-4 transform transition-transform duration-200 md:static md:translate-x-0 md:w-56 ${open ? 'translate-x-0' : '-translate-x-full'} md:block`}>
                <div className="mb-6 flex items-center justify-between">
                    <div className="font-bold text-[#3679e3]">NexusCRM</div>
                    <button type="button" onClick={onClose} className="md:hidden text-gray-300" aria-label="Close sidebar">
                        <X size={18} />
                    </button>
                </div>
                <nav className="space-y-2">
                <NavLink to="/dashboard" className={linkClass}><Home size={16} /> Dashboard</NavLink>
                <NavLink to="/customers" className={linkClass}><Users size={16} /> Customers</NavLink>
                <NavLink to="/contacts" className={linkClass}><FileText size={16} /> Contacts</NavLink>
                <NavLink to="/reports" className={linkClass}><Calendar size={16} /> Reports</NavLink>
                </nav>
            </aside>
        </>
    )
}