import React from 'react'

export default function KpiCard({ title, value, delta, children }) {
    return (
        <div className="bg-white/5 p-4 rounded-md shadow-sm min-w-[180px]">
            <div className="flex items-start justify-between">
                <div>
                    <div className="text-xs text-gray-300">{title}</div>
                    <div className="text-xl font-semibold text-white">{value}</div>
                </div>
                <div className="text-sm text-green-400">{delta}</div>
            </div>
            {children}
        </div>
    )
}
