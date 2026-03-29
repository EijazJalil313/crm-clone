import React from 'react'
import Sidebar from '../components/layout/Sidebar'
import Navbar from '../components/layout/Navbar'
import PageHeader from '../components/layout/PageHeader'
import KpiCard from '../components/pages/dashboard/KpiCard'
import ChartPlaceholder from '../components/pages/dashboard/ChartPlaceholder'
import { useEffect, useState } from 'react'
import { getMonthlyRevenue, getCustomerGrowth } from '../services/api/customersApi'
import { useDispatch, useSelector } from 'react-redux'
import { fetchCustomers } from '../redux/slices/customersSlice'
import { selectAllCustomers } from '../redux/slices/customersSlice'
import { UserPlus, DollarSign, Percent, ShoppingCart } from 'lucide-react'
import colors from '../theme/colors'

export default function Dashboard() {
    // derived KPIs (computed from API data when available)
    const computeKpis = (customersArr, monthlyRev, growth) => {
        const revVals = (monthlyRev || []).map(d => Number(d.value || 0))
        const revSum = revVals.reduce((s, v) => s + v, 0)
        const last = revVals[revVals.length - 1] || 0
        const prev = revVals[revVals.length - 2] || last || 1
        const revDelta = prev ? (((last - prev) / Math.max(prev, 1)) * 100) : 0

        const growthVals = (growth || []).map(d => Number(d.value || 0))
        const latestGrowth = growthVals[growthVals.length - 1] || 0
        const prevGrowth = growthVals[growthVals.length - 2] || latestGrowth || 1
        const newCustomers = Math.max(0, Math.round(latestGrowth - prevGrowth)) || (customersArr || []).length
        const newCustDelta = prevGrowth ? (((latestGrowth - prevGrowth) / Math.max(prevGrowth, 1)) * 100) : 0

        const avgDeal = (customersArr && customersArr.length) ? Math.round(revSum / customersArr.length) : 0

        return [
            { title: 'New Customers', value: newCustomers, delta: `${newCustDelta >= 0 ? '+' : ''}${newCustDelta.toFixed(1)}%`, icon: <UserPlus size={18} /> },
            { title: 'Revenue', value: `$${revSum.toLocaleString()}`, delta: `${revDelta >= 0 ? '+' : ''}${revDelta.toFixed(1)}%`, icon: <DollarSign size={18} /> },
            { title: 'Conversion Rate', value: '2%', delta: '-1.8%', icon: <Percent size={18} /> },
            { title: 'Avg. Deal Size', value: `$${avgDeal.toLocaleString()}`, delta: '+3.1%', icon: <ShoppingCart size={18} /> },
        ]
    }

    const columns = [
        { key: 'name', title: 'Name' },
        { key: 'revenue', title: 'Revenue' },
        { key: 'status', title: 'Status' }
    ]
    const dispatch = useDispatch()
    const customers = useSelector(selectAllCustomers)
    const [monthlyRevenue, setMonthlyRevenue] = useState([])
    const [customerGrowth, setCustomerGrowth] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [sidebarOpen, setSidebarOpen] = useState(false)

    useEffect(() => {
        let mounted = true
        let timer = null
        async function load() {
            if (!mounted) return
            setLoading(true)
            try {
                // fetch customers via redux to keep global state in sync
                const [rev, growth] = await Promise.all([
                    getMonthlyRevenue(),
                    getCustomerGrowth(),
                ])
                if (!mounted) return
                dispatch(fetchCustomers())
                setMonthlyRevenue(rev || [])
                setCustomerGrowth(growth || [])
                setError(null)
            } catch (err) {
                if (!mounted) return
                setError(err.message || 'Failed to load data')
            } finally {
                if (!mounted) return
                setLoading(false)
            }
        }

        load()
        // Poll every 10s for near-real-time updates
        timer = setInterval(load, 10000)
        return () => { mounted = false; if (timer) clearInterval(timer) }
    }, [])

    return (
        <div className="min-h-screen font-sans" style={{ backgroundColor: colors.app.background, color: colors.text.primary }}>
            <div className="flex">
                <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
                <div className="flex-1 min-w-0 md:ml-0" style={{ borderLeft: `1px solid ${colors.border.strong}` }}>
                    <Navbar onMenuClick={() => setSidebarOpen(true)} />
                    <main className="p-6">
                        <PageHeader
                            title="Dashboard"
                            description="Here's a snapshot of your business performance."
                            className="mb-6"
                        />

                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                            {computeKpis(customers, monthlyRevenue, customerGrowth).map(k => (
                                <KpiCard key={k.title} title={k.title} value={k.value} delta={k.delta} icon={k.icon} />
                            ))}
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <div>
                                <div className="mb-3 text-sm" style={{ color: colors.text.secondary }}>Monthly Revenue</div>
                                <ChartPlaceholder data={monthlyRevenue} height={320} type="bar" />
                            </div>

                            <div>
                                <div className="mb-3 text-sm" style={{ color: colors.text.secondary }}>Customer Growth</div>
                                <ChartPlaceholder data={customerGrowth} height={320} type="line" />
                            </div>
                        </div>

                        {/* Customers table moved to Customers page */}
                    </main>
                </div>
            </div>
        </div>
    )
}
