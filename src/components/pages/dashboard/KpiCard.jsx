import React from 'react'

export default function KpiCard({ title, value, delta, icon, children }) {
    return (
        <div className="p-4 rounded-md min-w-[240px]" style={{ border: '1px solid rgba(255,255,255,0.06)', background: 'transparent' }}>
                <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-col items-start">
                        <div className="text-sm text-gray-300">{title}</div>
                        <div className="text-xl font-semibold text-white mt-1">{value}</div>
                        <div className={`text-sm mt-1 ${String(delta || '').startsWith('-') ? 'text-red-400' : 'text-green-400'}`}>{delta}</div>
                    </div>
                    <div className="flex items-center gap-2">
                        {icon && <div className="p-2 rounded-md text-gray-200">{icon}</div>}
                    </div>
                </div>
            {children}
        </div>
    )
}