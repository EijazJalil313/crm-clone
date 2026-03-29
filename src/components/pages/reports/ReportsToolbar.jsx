import React from 'react'

export default function ReportsToolbar({ searchTerm, onSearchChange }) {
  return (
    <div className="mb-4 flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="w-full sm:max-w-[290px]">
        <input
          type="search"
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search reports..."
          className="h-10 w-full rounded-md border border-white/10 bg-transparent px-3 text-sm text-white placeholder:text-slate-500 outline-none transition-colors focus:border-white/20"
        />
      </div>
    </div>
  )
}
