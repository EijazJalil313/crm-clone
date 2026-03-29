import React, { useEffect, useMemo, useState } from 'react'
import Sidebar from '../components/layout/Sidebar'
import Navbar from '../components/layout/Navbar'
import PageHeader from '../components/layout/PageHeader'
import { useDispatch, useSelector } from 'react-redux'
import { deleteCustomer, fetchCustomers, selectAllCustomers, selectCustomersError, selectCustomersStatus, updateCustomer } from '../redux/slices/customersSlice'
import CustomersToolbar from '../components/pages/customers/CustomersToolbar'
import CustomersList from '../components/pages/customers/CustomersList'
import { Plus } from 'lucide-react'
import { Button } from '../components/ui/button'
import { CustomerEditModal, ContactModal } from '../components/pages/customers/CustomerModal'
import { addContact, fetchContacts } from '../redux/slices/contactsSlice'

export default function CustomersPage() {
  const dispatch = useDispatch()
  const customers = useSelector(selectAllCustomers)
  const customersStatus = useSelector(selectCustomersStatus)
  const error = useSelector(selectCustomersError)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [filterOpen, setFilterOpen] = useState(false)
  const [editingCustomer, setEditingCustomer] = useState(null)
  const [contactModalOpen, setContactModalOpen] = useState(false)
  const [savingCustomer, setSavingCustomer] = useState(false)
  const [savingContact, setSavingContact] = useState(false)
  const loading = customersStatus === 'loading' || customersStatus === 'idle'
  const initialLoading = loading && customers.length === 0

  const filteredCustomers = useMemo(() => {
    const query = searchTerm.trim().toLowerCase()
    return customers.filter((customer) => {
      const matchesQuery = !query || [customer.name, customer.email, customer.company, customer.status]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(query))
      const matchesStatus = statusFilter === 'All' || customer.status === statusFilter
      return matchesQuery && matchesStatus
    })
  }, [customers, searchTerm, statusFilter])

  useEffect(() => {
    async function load() {
      try {
        await dispatch(fetchCustomers())
      } catch {
        // Redux slice stores the error state; keep polling resilient.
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
          <Navbar onMenuClick={() => setSidebarOpen(true)} />
          <main className="p-4 sm:p-6 lg:p-8">
            <PageHeader title="Customers" description="Manage your customer base." />

            <CustomersToolbar
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              statusFilter={statusFilter}
              onStatusFilterChange={(option) => {
                setStatusFilter(option)
                setFilterOpen(false)
              }}
              filterOpen={filterOpen}
              onToggleFilter={setFilterOpen}
            />

            <div className="mb-4 flex justify-end">
              <Button
                type="button"
                variant="outline"
                onClick={() => setContactModalOpen(true)}
                className="inline-flex items-center gap-2 border-white/10 bg-white/5 text-white hover:bg-white/10"
              >
                <Plus size={16} /> Add Contact
              </Button>
            </div>

            {initialLoading ? (
              <CustomersList loading />
            ) : error ? (
              <div className="rounded-lg border border-rose-500/20 bg-rose-500/10 p-6 text-sm text-rose-300">Error: {error}</div>
            ) : filteredCustomers.length === 0 ? (
              <div className="rounded-lg border border-white/10 bg-white/5 p-6 text-sm text-gray-300">
                {searchTerm || statusFilter !== 'All'
                  ? 'No customers matched your search or filter.'
                  : 'No customers found.'}
              </div>
            ) : (
              <CustomersList
                customers={filteredCustomers}
                onEditCustomer={(customer) => setEditingCustomer(customer)}
                onDeleteCustomer={async (customer) => {
                  const confirmed = window.confirm(`Delete ${customer.name}?`)
                  if (!confirmed) return
                  await dispatch(deleteCustomer(customer.id)).unwrap()
                  await dispatch(fetchCustomers()).unwrap()
                }}
              />
            )}

            <CustomerEditModal
              open={Boolean(editingCustomer)}
              customer={editingCustomer}
              submitting={savingCustomer}
              onClose={() => setEditingCustomer(null)}
              onSubmit={async (changes) => {
                if (!editingCustomer) return
                setSavingCustomer(true)
                try {
                  await dispatch(updateCustomer({ id: editingCustomer.id, changes })).unwrap()
                  setEditingCustomer(null)
                  await dispatch(fetchCustomers()).unwrap()
                } finally {
                  setSavingCustomer(false)
                }
              }}
            />

            <ContactModal
              open={contactModalOpen}
              customers={customers}
              submitting={savingContact}
              onClose={() => setContactModalOpen(false)}
              onSubmit={async (payload) => {
                setSavingContact(true)
                try {
                  await dispatch(addContact(payload)).unwrap()
                  await dispatch(fetchContacts()).unwrap()
                  setContactModalOpen(false)
                  await dispatch(fetchCustomers()).unwrap()
                } finally {
                  setSavingContact(false)
                }
              }}
            />
          </main>
        </div>
      </div>
    </div>
  )
}
