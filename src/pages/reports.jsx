import React, { useEffect, useMemo, useState } from 'react'
import Sidebar from '../components/layout/Sidebar'
import Navbar from '../components/layout/Navbar'
import PageHeader from '../components/layout/PageHeader'
import { useDispatch, useSelector } from 'react-redux'
import { fetchReports, selectAllReports, selectReportsError, selectReportsStatus } from '../redux/slices/reportsSlice'
import { getMonthlyRevenue, getCustomerGrowth } from '../services/api/customersApi'
import ChartPlaceholder from '../components/pages/dashboard/ChartPlaceholder'
import colors from '../theme/colors'

export default function ReportsPage() {
  const dispatch = useDispatch()
  const reports = useSelector(selectAllReports)
  const reportsStatus = useSelector(selectReportsStatus)
  const error = useSelector(selectReportsError)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [monthlyRevenue, setMonthlyRevenue] = useState([])
  const [customerGrowth, setCustomerGrowth] = useState([])

  const loading = reportsStatus === 'loading' || reportsStatus === 'idle'
  const filteredReports = useMemo(() => {
    const query = searchTerm.trim().toLowerCase()
    if (!query) return reports

    return reports.filter((report) => {
      const searchable = [report.title, report.period, report.category, report.description].filter(Boolean)
      return searchable.some((value) => String(value).toLowerCase().includes(query))
    })
  }, [reports, searchTerm])

  useEffect(() => {
    async function load() {
      try {
        const [rev, growth] = await Promise.all([
          getMonthlyRevenue(),
          getCustomerGrowth(),
        ])
        await dispatch(fetchReports())
        setMonthlyRevenue(rev || [])
        setCustomerGrowth(growth || [])
      } catch {
        // slice stores errors
      }
    }

    load()
    const timer = setInterval(load, 10000)
    return () => clearInterval(timer)
  }, [dispatch])

  return (
    <div className="min-h-screen font-sans" style={{ backgroundColor: colors.app.background, color: colors.text.primary }}>
      <div className="flex">
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <div className="flex-1 min-w-0 md:ml-0" style={{ borderLeft: `1px solid ${colors.border.strong}` }}>
          <Navbar onMenuClick={() => setSidebarOpen(true)} showSearch={false} showLogout />

          <main className="p-4 sm:p-6 lg:p-8">
            <PageHeader title="Reports" description="Track revenue, conversion, and overall performance with a compact executive view." />
            {error ? (
              <div className="rounded-lg p-6 text-sm" style={{ border: '1px solid rgba(244, 63, 94, 0.20)', backgroundColor: 'rgba(244, 63, 94, 0.10)', color: '#fda4af' }}>
                Error: {error}
              </div>
            ) : loading ? (
              <div className="space-y-6">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
                  {Array.from({ length: 4 }).map((_, index) => (
                    <div key={index} className="h-[104px] animate-pulse rounded-md border border-white/10 bg-white/5" />
                  ))}
                </div>
                <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
                  <div className="h-[360px] animate-pulse rounded-md border border-white/10 bg-white/5" />
                  <div className="h-[360px] animate-pulse rounded-md border border-white/10 bg-white/5" />
                </div>
              </div>
            ) : (
              <>
                <div className="mb-6 flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="w-full sm:max-w-[290px]">
                    <input
                      type="search"
                      value={searchTerm}
                      onChange={(event) => setSearchTerm(event.target.value)}
                      placeholder="Search reports..."
                      className="h-10 w-full rounded-md border border-white/10 bg-transparent px-3 text-sm text-white placeholder:text-slate-500 outline-none transition-colors focus:border-white/20"
                    />
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
                    <section>
                      <div className="mb-3 text-sm text-gray-300">Revenue by Month</div>
                      <ChartPlaceholder data={monthlyRevenue} height={320} type="bar" />
                    </section>

                    <section>
                      <div className="mb-3 text-sm text-gray-300">Performance Trend</div>
                      <ChartPlaceholder data={customerGrowth} height={320} type="line" />
                    </section>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <div>
                        <h2 className="text-base font-semibold text-white">Recent Reports</h2>
                        <p className="text-sm text-gray-400">Search results and seeded report entries from the JSON server.</p>
                      </div>
                      <div className="text-sm text-gray-400">{filteredReports.length} items</div>
                    </div>

                    <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                      {filteredReports.map((report) => (
                        <article key={report.id} className="rounded-lg border border-white/10 p-4" style={{ backgroundColor: 'rgba(8, 20, 46, 0.70)' }}>
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <h3 className="text-sm font-semibold text-white">{report.title}</h3>
                              <p className="mt-1 text-xs text-gray-400">{report.period} · {report.category}</p>
                            </div>
                            <span className="rounded-full border border-white/10 px-2 py-1 text-[11px] text-blue-200">
                              {report.revenueDelta || 'Report'}
                            </span>
                          </div>
                          <p className="mt-3 text-sm leading-6 text-gray-300">{report.description}</p>
                        </article>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}
