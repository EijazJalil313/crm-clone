import React from 'react'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'
import KpiCard from '../components/KpiCard'
import ChartPlaceholder from '../components/ChartPlaceholder'
import DataTable from '../components/DataTable'
import { monthlyRevenue, customerGrowth, customers } from '../../lib/mockData'

export default function Dashboard() {
    const kpis = [
        { title: 'New Customers', value: 45, delta: '+12.5%' },
        { title: 'Revenue', value: '$120,500', delta: '+8.2%' },
        { title: 'Conversion Rate', value: '2%', delta: '-1.8%' },
        { title: 'Avg. Deal Size', value: '$2,678', delta: '+3.1%' }
    ]

    const columns = [
        { key: 'name', title: 'Name' },
        { key: 'revenue', title: 'Revenue' },
        { key: 'status', title: 'Status' }
    ]

    return (
        <div className="min-h-screen bg-[#071025] text-white font-sans">
            <div className="flex">
                <Sidebar />
                <div className="flex-1">
                    <Navbar />
                    <main className="p-6">
                        <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
                        <p className="text-sm text-gray-300 mb-6">Here's a snapshot of your business performance.</p>

                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                            {kpis.map(k => <KpiCard key={k.title} title={k.title} value={k.value} delta={k.delta} />)}
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <div>
                                <div className="mb-3 text-sm text-gray-300">Monthly Revenue</div>
                                <ChartPlaceholder data={monthlyRevenue} height={220} />
                            </div>

                            <div>
                                <div className="mb-3 text-sm text-gray-300">Customer Growth</div>
                                <ChartPlaceholder data={customerGrowth} height={220} />
                            </div>
                        </div>

                        <div className="mt-6">
                            <h2 className="text-lg font-semibold mb-3">Customers</h2>
                            <DataTable rows={customers} columns={columns} />
                        </div>
                    </main>
                </div>
            </div>
        </div>
    )
}
