import React from 'react'
import { FileText, Tag } from 'lucide-react'
import { getDisplayTags, getInitials } from './contactsUtils'
import colors from '../../../theme/colors'

function TagPill({ children }) {
  return (
    <span className="inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold" style={{ border: `1px solid ${colors.border.subtle}`, backgroundColor: colors.app.surfaceElevated, color: colors.text.primary }}>
      {children}
    </span>
  )
}

function ActionButton({ icon, children, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors"
      style={{ border: `1px solid ${colors.border.strong}`, backgroundColor: colors.app.surfaceSoft, color: colors.text.primary }}
    >
      {icon}
      {children}
    </button>
  )
}

export default function ContactCard({ contact }) {
  const tags = getDisplayTags(contact)

  return (
    <article className="flex min-h-[166px] flex-col rounded-lg px-4 py-4 shadow-[0_0_0_1px_rgba(255,255,255,0.01)] transition-colors sm:px-5 sm:py-5" style={{ border: `1px solid ${colors.border.strong}`, backgroundColor: colors.app.background }}>
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold" style={{ border: `1px solid ${colors.border.strong}`, backgroundColor: '#d8dbe2', color: '#64748b' }}>
          {getInitials(contact.name)}
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="text-[18px] font-semibold leading-tight sm:text-[20px]" style={{ color: colors.text.primary }}>
            {contact.name}
          </h3>
          <p className="mt-0.5 text-xs sm:text-[13px]" style={{ color: colors.text.muted }}>
            {contact.role || 'Contact'}
          </p>
        </div>
      </div>

      <div className="mt-4 text-sm sm:text-[13px]" style={{ color: colors.text.muted }}>
        {contact.email}
      </div>

      <div className="mt-2 flex flex-wrap gap-2">
        {tags.slice(0, 2).map((tag) => (
          <TagPill key={tag}>{tag}</TagPill>
        ))}
      </div>

      <div className="mt-auto flex justify-end gap-2 pt-5">
        <ActionButton icon={<Tag size={14} />}>Tags</ActionButton>
        <ActionButton icon={<FileText size={14} />}>Notes</ActionButton>
      </div>
    </article>
  )
}
