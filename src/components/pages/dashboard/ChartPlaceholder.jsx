import React from 'react'
import colors from '../../../theme/colors'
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
    <div className="rounded-md p-3" style={{ height, border: `1px solid ${colors.border.soft}` }}>
      <ResponsiveContainer width="100%" height="100%">
        {type === 'bar' ? (
            <BarChart data={chartData} margin={{ top: 8, right: 12, left: 0, bottom: 24 }}>
              <CartesianGrid vertical={false} strokeDasharray="2 2" stroke="rgba(226,232,240,0.5)" strokeWidth={1} />
            <XAxis dataKey="name" tick={{ fill: colors.text.secondary }} axisLine={false} tickLine={false} />
            <YAxis tickFormatter={numberFormatter} tick={{ fill: colors.text.secondary }} axisLine={false} tickLine={false} tickCount={5} />
            <Tooltip formatter={(value) => numberFormatter(Number(value))} labelStyle={{ color: colors.text.secondary }} />
            <Bar dataKey="value" fill={colors.brand.accent} radius={[3, 3, 0, 0]} />
          </BarChart>
        ) : (
          <LineChart data={chartData} margin={{ top: 8, right: 12, left: 0, bottom: 24 }}>
            <CartesianGrid vertical={false} strokeDasharray="2 2" stroke="rgba(226,232,240,0.5)" strokeWidth={1} />
            <XAxis dataKey="name" tick={{ fill: colors.text.secondary }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: colors.text.secondary }} axisLine={false} tickLine={false} ticks={[0, 45, 90, 135, 180]} domain={[0, 180]} />
            <Tooltip formatter={(value) => numberFormatter(Number(value))} labelStyle={{ color: colors.text.secondary }} />

            <Line
              type="monotone"
              dataKey="value"
              stroke={colors.brand.accent}
              strokeWidth={2.2}
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              dot={{ r: 4 , fill: colors.brand.accent, stroke: colors.brand.accent, strokeWidth: 1 }}
              activeDot={{ r: 5, fill: colors.brand.accent, stroke: colors.brand.accent, strokeWidth: 1 }}
            />
          </LineChart>
        )}
      </ResponsiveContainer>
    </div>
  )
}