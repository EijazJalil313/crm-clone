import React from 'react'

export default function ContactsToolbar({ searchTerm, onSearchChange }) {
  return (
    <div className="mb-4 flex w-full flex-col gap-3">
      <div className="w-full sm:max-w-[290px]">
        <input
          type="search"
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search contacts..."
          className="h-10 w-full rounded-md border border-white/10 bg-transparent px-3 text-sm text-white placeholder:text-slate-500 outline-none transition-colors focus:border-white/20"
        />
      </div>
    </div>
  )
}
