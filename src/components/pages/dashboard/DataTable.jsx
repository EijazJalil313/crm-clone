import React from 'react'

export default function DataTable({ rows, columns }) {
    return (
        <div className="bg-white/5 rounded-md overflow-hidden">
            <table className="w-full text-left">
                <thead className="text-xs text-gray-400 uppercase text-left">
                    <tr>
                        {columns.map((c) => <th key={c.key} className="px-3 py-2">{c.title}</th>)}
                    </tr>
                </thead>
                <tbody>
                    {rows.map((r) => (
                        <tr key={r.id} className="border-t border-white/5">
                            {columns.map(c => <td key={c.key} className="px-3 py-2 text-sm text-gray-200">{r[c.key]}</td>)}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}