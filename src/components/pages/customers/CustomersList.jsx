import React from 'react'
import { ArrowUpDown, BriefcaseBusiness, CalendarDays, Loader2, PencilLine, Trash2 } from 'lucide-react'
import { formatDate, getInitials, statusStyles } from './customersUtils'
import colors from '../../../theme/colors'

function SkeletonBlock({ className = '' }) {
  return <div className={`animate-pulse rounded-md ${className}`} style={{ backgroundColor: 'rgba(255,255,255,0.10)' }} />
}

export default function CustomersList({ customers, loading = false, onEditCustomer, onDeleteCustomer }) {
  if (loading) {
    return (
      <div className="rounded-xl p-4" style={{ border: `1px solid ${colors.border.strong}`, backgroundColor: colors.app.background }}>
        <div className="flex items-center justify-between rounded-lg px-4 py-3" style={{ border: `1px solid ${colors.border.strong}`, backgroundColor: 'rgba(255,255,255,0.05)' }}>
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full" style={{ border: `1px solid ${colors.border.strong}`, backgroundColor: 'rgba(255,255,255,0.10)' }}>
              <Loader2 size={16} className="animate-spin" style={{ color: colors.text.primary }} />
            </div>
            <div>
              <div className="text-sm font-medium" style={{ color: colors.text.primary }}>Loading customers</div>
              <div className="text-xs" style={{ color: colors.text.muted }}>Fetching the latest data</div>
            </div>
          </div>
        </div>

        <div className="mt-4 hidden overflow-hidden rounded-md lg:block" style={{ border: `1px solid ${colors.border.strong}`, backgroundColor: colors.app.background }}>
          <div className="overflow-x-auto">
            <table className="min-w-full text-left">
              <thead className="border-b text-xs uppercase tracking-wide" style={{ borderBottom: `1px solid ${colors.border.strong}`, backgroundColor: colors.app.background, color: colors.text.muted }}>
                <tr>
                  <th className="px-3 py-3 font-medium">Customer</th>
                  <th className="px-3 py-3 font-medium">Status</th>
                  <th className="px-3 py-3 font-medium">Company</th>
                  <th className="px-3 py-3 font-medium">Created</th>
                  <th className="px-3 py-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: 5 }).map((_, index) => (
                  <tr key={index} className="border-b border-white/5">
                    <td className="px-3 py-3"><SkeletonBlock className="h-10 w-full max-w-[240px]" /></td>
                    <td className="px-3 py-3"><SkeletonBlock className="h-8 w-24 rounded-full" /></td>
                    <td className="px-3 py-3"><SkeletonBlock className="h-4 w-32" /></td>
                    <td className="px-3 py-3"><SkeletonBlock className="h-4 w-24" /></td>
                    <td className="px-3 py-3"><SkeletonBlock className="h-8 w-24" /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-4 grid gap-4 lg:hidden">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="rounded-md p-4" style={{ border: `1px solid ${colors.border.strong}`, backgroundColor: colors.app.background }}>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <SkeletonBlock className="h-10 w-10 rounded-full" />
                  <div className="space-y-2">
                    <SkeletonBlock className="h-4 w-32" />
                    <SkeletonBlock className="h-3 w-48" />
                  </div>
                </div>
                <SkeletonBlock className="h-7 w-20 rounded-full" />
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <SkeletonBlock className="h-20" />
                <SkeletonBlock className="h-20" />
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="hidden overflow-hidden rounded-md lg:block" style={{ border: `1px solid ${colors.border.strong}`, backgroundColor: colors.app.background }}>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left">
            <thead className="border-b text-xs uppercase tracking-wide" style={{ borderBottom: `1px solid ${colors.border.strong}`, backgroundColor: colors.app.background, color: colors.text.muted }}>
              <tr>
                <th className="px-3 py-3 font-medium">
                  <div className="flex items-center gap-2">
                    Customer <ArrowUpDown size={12} />
                  </div>
                </th>
                <th className="px-3 py-3 font-medium">
                  <div className="flex items-center gap-2">
                    Status <ArrowUpDown size={12} />
                  </div>
                </th>
                <th className="px-3 py-3 font-medium">
                  <div className="flex items-center gap-2">
                    Company <ArrowUpDown size={12} />
                  </div>
                </th>
                <th className="px-3 py-3 font-medium">
                  <div className="flex items-center gap-2">
                    Created <ArrowUpDown size={12} />
                  </div>
                </th>
                <th className="px-3 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((customer) => (
                <tr key={customer.id} className="border-b border-white/5 hover:bg-white/[0.02]">
                  <td className="px-3 py-2.5">
                    <div className="flex items-center gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full text-[10px] font-semibold" style={{ border: `1px solid ${colors.border.strong}`, backgroundColor: 'rgba(255,255,255,0.10)', color: colors.text.primary }}>
                        {getInitials(customer.name)}
                      </div>
                      <div>
                        <div className="text-sm font-semibold" style={{ color: colors.text.primary }}>{customer.name}</div>
                        <div className="text-xs" style={{ color: colors.text.muted }}>{customer.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-2.5">
                    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[customer.status] || 'bg-slate-500/15 text-slate-300 border border-slate-500/20'}`}>
                      {customer.status}
                    </span>
                  </td>
                  <td className="px-3 py-2.5 text-sm font-medium text-gray-200">{customer.company}</td>
                  <td className="px-3 py-2.5 text-sm font-medium text-gray-200">{formatDate(customer.createdAt)}</td>
                  <td className="px-3 py-2.5">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => onEditCustomer?.(customer)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-md"
                        style={{ border: `1px solid ${colors.border.strong}`, backgroundColor: 'rgba(255,255,255,0.05)', color: colors.text.secondary }}
                        aria-label={`Edit ${customer.name}`}
                      >
                        <PencilLine size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteCustomer?.(customer)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-rose-500/20 bg-rose-500/10 text-rose-300 hover:bg-rose-500/20 hover:text-rose-200"
                        aria-label={`Delete ${customer.name}`}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid gap-4 lg:hidden">
        {customers.map((customer) => (
          <div key={customer.id} className="rounded-md p-4" style={{ border: `1px solid ${colors.border.strong}`, backgroundColor: colors.app.background }}>
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full text-xs font-semibold" style={{ border: `1px solid ${colors.border.strong}`, backgroundColor: 'rgba(255,255,255,0.10)', color: colors.text.primary }}>
                  {getInitials(customer.name)}
                </div>
                <div>
                  <div className="font-semibold" style={{ color: colors.text.primary }}>{customer.name}</div>
                  <div className="text-sm" style={{ color: colors.text.muted }}>{customer.email}</div>
                </div>
              </div>
              <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[customer.status] || 'bg-slate-500/15 text-slate-300 border border-slate-500/20'}`}>
                {customer.status}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-gray-300">
              <div className="rounded-md p-3" style={{ border: `1px solid ${colors.border.strong}`, backgroundColor: colors.app.background }}>
                <div className="mb-1 flex items-center gap-2 text-xs" style={{ color: colors.text.muted }}><BriefcaseBusiness size={12} /> Company</div>
                <div className="font-medium" style={{ color: colors.text.primary }}>{customer.company}</div>
              </div>
              <div className="rounded-md p-3" style={{ border: `1px solid ${colors.border.strong}`, backgroundColor: colors.app.background }}>
                <div className="mb-1 flex items-center gap-2 text-xs" style={{ color: colors.text.muted }}><CalendarDays size={12} /> Created</div>
                <div className="font-medium" style={{ color: colors.text.primary }}>{formatDate(customer.createdAt)}</div>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => onEditCustomer?.(customer)}
                className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm"
                style={{ border: `1px solid ${colors.border.strong}`, backgroundColor: 'rgba(255,255,255,0.05)', color: colors.text.secondary }}
              >
                <PencilLine size={14} /> Edit
              </button>
              <button
                type="button"
                onClick={() => onDeleteCustomer?.(customer)}
                className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm"
                style={{ border: '1px solid rgba(244, 63, 94, 0.2)', backgroundColor: 'rgba(244, 63, 94, 0.10)', color: '#fda4af' }}
              >
                <Trash2 size={14} /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
