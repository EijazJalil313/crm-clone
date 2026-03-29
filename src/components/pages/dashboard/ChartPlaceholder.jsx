import React from 'react'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  LineChart,
  Line,
  LabelList,
} from 'recharts'

function numberFormatter(value) {
  if (typeof value !== 'number') return value
  return value >= 1000 ? value.toLocaleString() : value
}

export default function ChartPlaceholder({ data = [], height = 160, type = 'bar' }) {
  const chartData = data.map((d, i) => ({
    name: d.month || d.name || `#${i + 1}`,
    value: Number(d.value ?? d.amount ?? 0),
  }))

  return (
    <div className="rounded-md p-3" style={{ height, border: '1px solid rgba(255,255,255,0.06)' }}>
      <ResponsiveContainer width="100%" height="100%">
        {type === 'bar' ? (
            <BarChart data={chartData} margin={{ top: 8, right: 12, left: 0, bottom: 24 }}>
              <CartesianGrid vertical={false} strokeDasharray="2 2" stroke="rgba(226,232,240,0.5)" strokeWidth={1} />
            <XAxis dataKey="name" tick={{ fill: '#cbd5e1' }} axisLine={false} tickLine={false} />
            <YAxis tickFormatter={numberFormatter} tick={{ fill: '#cbd5e1' }} axisLine={false} tickLine={false} tickCount={5} />
            <Tooltip formatter={(value) => numberFormatter(Number(value))} labelStyle={{ color: '#cbd5e1' }} />
            <Bar dataKey="value" fill="#3b82f6" radius={[3, 3, 0, 0]} />
          </BarChart>
        ) : (
          <LineChart data={chartData} margin={{ top: 8, right: 12, left: 0, bottom: 24 }}>
            <CartesianGrid vertical={false} strokeDasharray="2 2" stroke="rgba(226,232,240,0.5)" strokeWidth={1} />
            <XAxis dataKey="name" tick={{ fill: '#cbd5e1' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#cbd5e1' }} axisLine={false} tickLine={false} ticks={[0, 45, 90, 135, 180]} domain={[0, 180]} />
            <Tooltip formatter={(value) => numberFormatter(Number(value))} labelStyle={{ color: '#cbd5e1' }} />

            <Line
              type="monotone"
              dataKey="value"
              stroke="#3B82F6"
              strokeWidth={2.2}
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              dot={{ r: 4 , fill: '#3B82F6', stroke: '#3B82F6', strokeWidth: 1 }}
              activeDot={{ r: 5, fill: '#3B82F6', stroke: '#3B82F6', strokeWidth: 1 }}
            />
          </LineChart>
        )}
      </ResponsiveContainer>
    </div>
  )
}