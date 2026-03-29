import React, { useEffect, useMemo, useState } from 'react'
import Sidebar from '../components/layout/Sidebar'
import Navbar from '../components/layout/Navbar'
import PageHeader from '../components/layout/PageHeader'
import { useDispatch, useSelector } from 'react-redux'
import { fetchContacts, selectAllContacts, selectContactsError, selectContactsStatus } from '../redux/slices/contactsSlice'
import ContactsToolbar from '../components/pages/contacts/ContactsToolbar'
import ContactsGrid from '../components/pages/contacts/ContactsGrid'
import colors from '../theme/colors'

export default function ContactsPage() {
  const dispatch = useDispatch()
  const contacts = useSelector(selectAllContacts)
  const contactsStatus = useSelector(selectContactsStatus)
  const error = useSelector(selectContactsError)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')

  const loading = contactsStatus === 'loading' || contactsStatus === 'idle'
  const filteredContacts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase()
    return contacts.filter((contact) => {
      if (!query) return true
      const searchable = [
        contact.name,
        contact.role,
        contact.email,
        contact.phone,
        ...(Array.isArray(contact.tags) ? contact.tags : []),
      ].filter(Boolean)

      return searchable.some((value) => String(value).toLowerCase().includes(query))
    })
  }, [contacts, searchTerm])

  useEffect(() => {
    async function load() {
      try {
        await dispatch(fetchContacts())
      } catch {
        // Redux slice tracks the error state.
      }
    }

    load()
    const timer = setInterval(load, 8000)
    return () => clearInterval(timer)
  }, [dispatch])

  return (
    <div className="min-h-screen font-sans" style={{ backgroundColor: colors.app.background, color: colors.text.primary }}>
      <div className="flex">
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <div className="flex-1 min-w-0 md:ml-0" style={{ borderLeft: `1px solid ${colors.border.strong}` }}>
          <Navbar onMenuClick={() => setSidebarOpen(true)} showSearch={false} showLogout={false} showBrand />

          <main className="p-4 sm:p-6 lg:p-8">
            <PageHeader title="Contacts" description="Manage your contact lists and interactions." />

            <ContactsToolbar searchTerm={searchTerm} onSearchChange={setSearchTerm} />

            {error ? (
              <div className="rounded-lg p-6 text-sm" style={{ border: '1px solid rgba(244, 63, 94, 0.20)', backgroundColor: 'rgba(244, 63, 94, 0.10)', color: '#fda4af' }}>
                Error: {error}
              </div>
            ) : (
              <ContactsGrid loading={loading} contacts={filteredContacts} />
            )}
          </main>
        </div>
      </div>
    </div>
  )
}
