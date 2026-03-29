import React, { useEffect, useState } from 'react'
import { X, Plus } from 'lucide-react'
import { Button } from '../../ui/button'
import { Input } from '../../ui/input'
import colors from '../../../theme/colors'

const CUSTOMER_STATUS_OPTIONS = ['Lead', 'Active', 'Churned']

function ModalShell({ title, onClose, children, footer }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6 "
      style={{ backgroundColor: 'rgba(2, 8, 23, 0.80)' }}
      onMouseDown={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl shadow-2xl shadow-black/50"
        style={{ border: `1px solid ${colors.border.strong}`, backgroundColor: colors.app.background }}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: `1px solid ${colors.border.strong}` }}>
          <div>
            <h2 className="text-lg font-semibold" style={{ color: colors.text.primary }}>{title}</h2>
          </div>
          <button type="button" onClick={onClose} className="rounded-md p-2" style={{ color: colors.text.muted }} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>
        <div className="px-5 py-4">{children}</div>
        <div className="flex items-center justify-end gap-3 px-5 py-4" style={{ borderTop: `1px solid ${colors.border.strong}` }}>{footer}</div>
      </div>
    </div>
  )
}

export function CustomerEditModal({ open, customer, onClose, onSubmit, submitting = false }) {
  const [form, setForm] = useState({ name: '', email: '', company: '', status: 'Lead', revenue: '' })
  const formId = 'customer-edit-form'

  useEffect(() => {
    if (customer) {
      setForm({
        name: customer.name || '',
        email: customer.email || '',
        company: customer.company || '',
        status: customer.status || 'Lead',
        revenue: customer.revenue ?? '',
      })
    }
  }, [customer])

  if (!open || !customer) return null

  const handleChange = (field, value) => setForm((current) => ({ ...current, [field]: value }))

  return (
    <ModalShell
      title="Edit Customer"
      onClose={onClose}
      footer={(
        <>
          <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
          <Button
            type="submit"
            form={formId}
            disabled={submitting}
          >
            Save Changes
          </Button>
        </>
      )}
    >
      <form
        id={formId}
        className="grid gap-4"
        onSubmit={(event) => {
          event.preventDefault()
          onSubmit({
            name: form.name.trim(),
            email: form.email.trim(),
            company: form.company.trim(),
            status: form.status,
            revenue: Number(form.revenue || 0),
          })
        }}
      >
        <label className="grid gap-2">
          <span className="text-sm" style={{ color: colors.text.secondary }}>Name</span>
          <Input value={form.name} onChange={(e) => handleChange('name', e.target.value)} required className="text-white" style={{ borderColor: colors.border.strong, backgroundColor: 'rgba(2, 8, 23, 0.80)' }} />
        </label>
        <label className="grid gap-2">
          <span className="text-sm" style={{ color: colors.text.secondary }}>Email</span>
          <Input value={form.email} onChange={(e) => handleChange('email', e.target.value)} type="email" required className="text-white" style={{ borderColor: colors.border.strong, backgroundColor: 'rgba(2, 8, 23, 0.80)' }} />
        </label>
        <label className="grid gap-2">
          <span className="text-sm" style={{ color: colors.text.secondary }}>Company</span>
          <Input value={form.company} onChange={(e) => handleChange('company', e.target.value)} required className="text-white" style={{ borderColor: colors.border.strong, backgroundColor: 'rgba(2, 8, 23, 0.80)' }} />
        </label>
        <label className="grid gap-2">
          <span className="text-sm" style={{ color: colors.text.secondary }}>Status</span>
          <select value={form.status} onChange={(e) => handleChange('status', e.target.value)} className="h-10 rounded-lg border px-3 text-sm outline-none" style={{ borderColor: colors.border.strong, backgroundColor: colors.app.background, color: colors.text.primary }}>
            {CUSTOMER_STATUS_OPTIONS.map((status) => (
              <option key={status} value={status} className="bg-slate-900">{status}</option>
            ))}
          </select>
        </label>
        <label className="grid gap-2">
          <span className="text-sm" style={{ color: colors.text.secondary }}>Revenue</span>
          <Input value={form.revenue} onChange={(e) => handleChange('revenue', e.target.value)} type="number" min="0" required className="text-white" style={{ borderColor: colors.border.strong, backgroundColor: 'rgba(2, 8, 23, 0.80)' }} />
        </label>
      </form>
    </ModalShell>
  )
}

export function ContactModal({ open, customers = [], onClose, onSubmit, submitting = false }) {
  const [form, setForm] = useState({ customerId: '', name: '', email: '', phone: '', role: '' })
  const formId = 'contact-create-form'

  useEffect(() => {
    if (open) {
      setForm({ customerId: '', name: '', email: '', phone: '', role: '' })
    }
  }, [open])

  if (!open) return null

  const handleChange = (field, value) => setForm((current) => ({ ...current, [field]: value }))

  return (
    <ModalShell
      title="Add Contact"
      onClose={onClose}
      footer={(
        <>
          <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
          <Button
            type="submit"
            form={formId}
            disabled={submitting}
          >
            <Plus size={16} className="mr-2" /> Add Contact
          </Button>
        </>
      )}
    >
      <form
        id={formId}
        className="grid gap-4"
        onSubmit={(event) => {
          event.preventDefault()
          onSubmit({
            customerId: Number(form.customerId),
            name: form.name.trim(),
            email: form.email.trim(),
            phone: form.phone.trim(),
            role: form.role.trim(),
            createdAt: new Date().toISOString(),
          })
        }}
      >
        <label className="grid gap-2">
          <span className="text-sm" style={{ color: colors.text.secondary }}>Customer</span>
          <select value={form.customerId} onChange={(e) => handleChange('customerId', e.target.value)} required className="h-10 rounded-lg border px-3 text-sm outline-none" style={{ borderColor: colors.border.strong, backgroundColor: 'rgba(255,255,255,0.05)', color: colors.text.primary }}>
            <option value="" className="bg-slate-900">Select customer</option>
            {customers.map((customer) => (
              <option key={customer.id} value={customer.id} className="bg-slate-900">{customer.name}</option>
            ))}
          </select>
        </label>
        <label className="grid gap-2">
          <span className="text-sm" style={{ color: colors.text.secondary }}>Contact Name</span>
          <Input value={form.name} onChange={(e) => handleChange('name', e.target.value)} required className="border-white/10 bg-white/5 text-white" />
        </label>
        <label className="grid gap-2">
          <span className="text-sm" style={{ color: colors.text.secondary }}>Email</span>
          <Input value={form.email} onChange={(e) => handleChange('email', e.target.value)} type="email" required className="border-white/10 bg-white/5 text-white" />
        </label>
        <label className="grid gap-2">
          <span className="text-sm" style={{ color: colors.text.secondary }}>Phone</span>
          <Input value={form.phone} onChange={(e) => handleChange('phone', e.target.value)} required className="border-white/10 bg-white/5 text-white" />
        </label>
        <label className="grid gap-2">
          <span className="text-sm" style={{ color: colors.text.secondary }}>Role</span>
          <Input value={form.role} onChange={(e) => handleChange('role', e.target.value)} required className="border-white/10 bg-white/5 text-white" />
        </label>
      </form>
    </ModalShell>
  )
}
