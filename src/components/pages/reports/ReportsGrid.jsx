import React from 'react'
import KpiCard from '../dashboard/KpiCard'
import ChartPlaceholder from '../dashboard/ChartPlaceholder'

export default function ReportsGrid({ summaryCards = [], trendA = [], trendB = [], loading = false }) {
  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="h-[104px] animate-pulse rounded-md border border-white/10 bg-white/5" />
          ))}
        </div>
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          <div className="h-[360px] animate-pulse rounded-md border border-white/10 bg-white/5" />
          <div className="h-[360px] animate-pulse rounded-md border border-white/10 bg-white/5" />
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
        {summaryCards.map((card) => (
          <KpiCard key={card.title} title={card.title} value={card.value} delta={card.delta} icon={card.icon} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <section>
          <div className="mb-3 text-sm text-gray-300">Revenue by Month</div>
          <ChartPlaceholder data={trendA} height={320} type="bar" />
        </section>

        <section>
          <div className="mb-3 text-sm text-gray-300">Performance Trend</div>
          <ChartPlaceholder data={trendB} height={320} type="line" />
        </section>
      </div>
    </div>
  )
}
