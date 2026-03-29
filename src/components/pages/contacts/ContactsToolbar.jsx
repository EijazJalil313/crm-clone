import React from 'react'
import colors from '../../../theme/colors'

export default function ContactsToolbar({ searchTerm, onSearchChange }) {
  return (
    <div className="mb-4 flex w-full flex-col gap-3">
      <div className="w-full sm:max-w-[290px]">
        <input
          type="search"
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search contacts..."
          className="h-10 w-full rounded-md border px-3 text-sm outline-none transition-colors"
          style={{ borderColor: colors.border.soft, backgroundColor: 'transparent', color: colors.text.primary }}
        />
      </div>
    </div>
  )
}
