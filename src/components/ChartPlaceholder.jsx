import React from 'react'

export default function ChartPlaceholder({ data, height = 160 }) {
    const max = Math.max(...data.map(d => d.value))
    return (
        <div className="bg-white/3 rounded-md p-3" style={{ height }}>
            <div className="flex items-end h-full gap-2">
                {data.map((d) => (
                    <div key={d.month} className="flex-1 flex items-end">
                        <div className="w-full bg-blue-500 rounded-t-md" style={{ height: `${(d.value / max) * 100}%` }} title={`${d.month}: ${d.value}`} />
                    </div>
                ))}
            </div>
        </div>
    )
}
