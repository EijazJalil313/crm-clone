import React, { useEffect, useMemo, useState } from 'react'
import Sidebar from '../components/layout/Sidebar'
import Navbar from '../components/layout/Navbar'
import PageHeader from '../components/layout/PageHeader'
import { useDispatch, useSelector } from 'react-redux'
import { fetchContacts, selectAllContacts, selectContactsError, selectContactsStatus } from '../redux/slices/contactsSlice'
import ContactsToolbar from '../components/pages/contacts/ContactsToolbar'
import ContactsGrid from '../components/pages/contacts/ContactsGrid'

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
    <div className="min-h-screen bg-[#020817] text-white font-sans">
      <div className="flex">
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <div className="flex-1 border-l border-white/10 min-w-0 md:ml-0">
          <Navbar onMenuClick={() => setSidebarOpen(true)} showSearch={false} showLogout={false} showBrand />

          <main className="p-4 sm:p-6 lg:p-8">
            <PageHeader title="Contacts" description="Manage your contact lists and interactions." />

            <ContactsToolbar searchTerm={searchTerm} onSearchChange={setSearchTerm} />

            {error ? (
              <div className="rounded-lg border border-rose-500/20 bg-rose-500/10 p-6 text-sm text-rose-300">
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
