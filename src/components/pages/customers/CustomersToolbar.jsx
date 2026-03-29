import React from 'react'
import { Filter, ArrowUpDown } from 'lucide-react'
import colors from '../../../theme/colors'

export default function CustomersToolbar({ searchTerm, onSearchChange, statusFilter, onStatusFilterChange, filterOpen, onToggleFilter }) {
  const filterOptions = ['All', 'Lead', 'Active', 'Churned']

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-2">
      <div className="relative w-full sm:max-w-[220px]">
        <input
          type="search"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search customers..."
          className="w-full rounded-lg bg-transparent py-2.5 px-4 text-sm focus:outline-none"
          style={{ border: `1px solid ${colors.border.soft}`, color: colors.text.primary }}
        />
      </div>

      <div className="flex items-center gap-3">
        <div className="relative">
          <button
            type="button"
            onClick={() => onToggleFilter((open) => !open)}
            className="inline-flex min-w-[140px] items-center justify-between rounded-lg px-3 py-2.5 text-sm focus:outline-none"
            style={{ border: `1px solid ${colors.border.strong}`, boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.02)', backgroundColor: colors.app.background, color: colors.text.primary }}
          >
            <span className="flex items-center gap-2">
              <Filter size={14} style={{ color: colors.text.secondary }} />
              <span>{statusFilter}</span>
            </span>
            <ArrowUpDown size={12} style={{ color: colors.text.muted }} />
          </button>

          {filterOpen && (
            <div className="absolute right-0 top-[calc(100%+8px)] z-20 w-full overflow-hidden rounded-lg shadow-lg shadow-black/30" style={{ border: `1px solid ${colors.border.strong}`, backgroundColor: colors.app.background }}>
              {filterOptions.map((option, index) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => onStatusFilterChange(option)}
                  className={`block w-full px-3 py-2.5 text-left text-sm hover:bg-white/[0.04] ${index !== 0 ? 'border-t border-white/10' : ''}`}
                  style={{ color: colors.text.primary }}
                >
                  {option}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
