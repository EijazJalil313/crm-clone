import React from 'react'
import { FileText, Tag } from 'lucide-react'
import { getDisplayTags, getInitials } from './contactsUtils'

function TagPill({ children }) {
  return (
    <span className="inline-flex items-center rounded-full border border-white/5 bg-[#1b2840] px-2.5 py-1 text-[11px] font-semibold text-slate-100">
      {children}
    </span>
  )
}

function ActionButton({ icon, children, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-[#050c1a] px-3 py-1.5 text-xs font-semibold text-white/90 transition-colors hover:bg-white/5"
    >
      {icon}
      {children}
    </button>
  )
}

export default function ContactCard({ contact }) {
  const tags = getDisplayTags(contact)

  return (
    <article className="flex min-h-[166px] flex-col rounded-lg border border-white/10 bg-[#020817] px-4 py-4 shadow-[0_0_0_1px_rgba(255,255,255,0.01)] transition-colors hover:bg-[#040d1d] sm:px-5 sm:py-5">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-[#d8dbe2] text-[10px] font-semibold text-slate-500">
          {getInitials(contact.name)}
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="text-[18px] font-semibold leading-tight text-white sm:text-[20px]">
            {contact.name}
          </h3>
          <p className="mt-0.5 text-xs text-slate-400 sm:text-[13px]">
            {contact.role || 'Contact'}
          </p>
        </div>
      </div>

      <div className="mt-4 text-sm text-slate-400 sm:text-[13px]">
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
