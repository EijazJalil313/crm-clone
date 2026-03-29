import React from 'react'
import colors from '../../../theme/colors'

export default function DataTable({ rows, columns }) {
    return (
        <div className="rounded-md overflow-hidden" style={{ backgroundColor: 'rgba(255,255,255,0.05)' }}>
            <table className="w-full text-left">
                <thead className="text-xs uppercase text-left" style={{ color: colors.text.muted }}>
                    <tr>
                        {columns.map((c) => <th key={c.key} className="px-3 py-2">{c.title}</th>)}
                    </tr>
                </thead>
                <tbody>
                    {rows.map((r) => (
                        <tr key={r.id} className="border-t" style={{ borderTop: `1px solid ${colors.border.subtle}` }}>
                            {columns.map(c => <td key={c.key} className="px-3 py-2 text-sm" style={{ color: colors.text.secondary }}>{r[c.key]}</td>)}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}