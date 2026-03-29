import React from 'react'
import { Loader2 } from 'lucide-react'
import ContactCard from './ContactCard'

function SkeletonCard() {
  return (
    <div className="flex min-h-[166px] flex-col rounded-lg border border-white/10 bg-[#020817] px-4 py-4 sm:px-5 sm:py-5">
      <div className="flex items-start gap-3">
        <div className="h-10 w-10 animate-pulse rounded-full bg-white/10" />
        <div className="flex-1 space-y-2">
          <div className="h-5 w-40 animate-pulse rounded bg-white/10" />
          <div className="h-3 w-24 animate-pulse rounded bg-white/10" />
        </div>
      </div>
      <div className="mt-4 h-3 w-48 animate-pulse rounded bg-white/10" />
      <div className="mt-3 flex gap-2">
        <div className="h-6 w-24 animate-pulse rounded-full bg-white/10" />
        <div className="h-6 w-20 animate-pulse rounded-full bg-white/10" />
      </div>
      <div className="mt-auto flex justify-end gap-2 pt-5">
        <div className="h-8 w-20 animate-pulse rounded-md bg-white/10" />
        <div className="h-8 w-20 animate-pulse rounded-md bg-white/10" />
      </div>
    </div>
  )
}

export default function ContactsGrid({ contacts = [], loading = false }) {
  if (loading) {
    return (
      <div>
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
          <Loader2 size={14} className="animate-spin" />
          <span>Loading contacts...</span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 5 }).map((_, index) => <SkeletonCard key={index} />)}
        </div>
      </div>
    )
  }

  if (!contacts.length) {
    return (
      <div className="rounded-lg border border-white/10 bg-white/5 p-6 text-sm text-slate-300">
        No contacts found.
      </div>
    )
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {contacts.map((contact) => (
        <ContactCard key={contact.id} contact={contact} />
      ))}
    </div>
  )
}
