import React from 'react'
import colors from '../../../theme/colors'

export default function KpiCard({ title, value, delta, icon, children }) {
    return (
        <div className="p-4 rounded-md min-w-[240px]" style={{ border: `1px solid ${colors.border.soft}`, background: 'transparent' }}>
                <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-col items-start">
                        <div className="text-sm" style={{ color: colors.text.secondary }}>{title}</div>
                        <div className="text-xl font-semibold mt-1" style={{ color: colors.text.primary }}>{value}</div>
                        <div className={`text-sm mt-1 ${String(delta || '').startsWith('-') ? 'text-red-400' : 'text-green-400'}`}>{delta}</div>
                    </div>
                    <div className="flex items-center gap-2">
                        {icon && <div className="p-2 rounded-md" style={{ color: colors.text.secondary }}>{icon}</div>}
                    </div>
                </div>
            {children}
        </div>
    )
}