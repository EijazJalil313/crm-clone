import React, { useEffect, useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchLeads, deleteLead, selectAllLeads } from '../../../redux/slices/leadsSlice'

export default function LeadsList() {
  const dispatch = useDispatch()
  const leads = useSelector(selectAllLeads)
  const status = useSelector((s) => s.leads.status)
  const error = useSelector((s) => s.leads.error)

  useEffect(() => {
    if (status === 'idle') dispatch(fetchLeads())
  }, [status, dispatch])

  const handleDelete = useCallback((id) => {
    if (!id) return
    dispatch(deleteLead(id))
  }, [dispatch])

  if (status === 'loading') return <div>Loading leads...</div>
  if (status === 'failed') return <div>Error: {error}</div>

  return (
    <div>
      <h3>Leads</h3>
      {leads.length === 0 ? (
        <div>No leads found</div>
      ) : (
        <ul>
          {leads.map((l) => (
            <li key={l.id} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <div style={{ flex: 1 }}>
                <strong>{l.name || '—'}</strong> — {l.email}
              </div>
              <button onClick={() => handleDelete(l.id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}