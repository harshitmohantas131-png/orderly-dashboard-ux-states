import { useState, useEffect } from 'react'
import { fetchOrders } from '../mockApi'
import SkeletonRow from './SkeletonRow'
import OrderRow from './OrderRow'
import EmptyState from './EmptyState'
import ErrorState from './ErrorState'
import FilterBar from './FilterBar'
import MetricsCards from './MetricsCards'

export default function OrdersDashboard() {
  const [orders,  setOrders]  = useState([])
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(null)

  // Filters State
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [priorityFilter, setPriorityFilter] = useState('All')

  const loadOrders = () => {
    setLoading(true)
    setError(null)
    setOrders([])

    fetchOrders()
      .then(data => {
        setOrders(data)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }

  useEffect(() => {
    loadOrders()
  }, [])

  // Clear filters
  const handleClearFilters = () => {
    setSearchQuery('')
    setStatusFilter('All')
    setPriorityFilter('All')
  }

  // Filter Logic
  const filteredOrders = orders.filter(order => {
    const matchesSearch = 
      (order.id && order.id.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (order.customer && order.customer.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (order.product && order.product.toLowerCase().includes(searchQuery.toLowerCase()))

    const matchesStatus = statusFilter === 'All' || order.status === statusFilter

    const matchesPriority = priorityFilter === 'All' || order.priority === priorityFilter

    return matchesSearch && matchesStatus && matchesPriority
  })

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 32px' }}>

      {/* ── PAGE HEADER ── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 40 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
            <div style={{ width: 38, height: 38, background: 'var(--accent)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>📦</div>
            <h1 style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-0.5px', color: 'var(--text-primary)' }}>Orders</h1>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>Manage and track all customer orders in one place.</p>
        </div>
        <button 
          onClick={loadOrders} 
          style={{
            padding: '10px 20px', 
            background: 'var(--accent)', 
            color: '#000',
            border: 'none', 
            borderRadius: 'var(--radius)', 
            fontSize: 14,
            fontWeight: 600, 
            cursor: 'pointer',
            transition: 'transform 0.15s ease',
          }}
          onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.02)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
        >
          ↻ Refresh
        </button>
      </div>

      {/* ── STAT CARDS ── */}
      <MetricsCards 
        orders={orders} 
        loading={loading} 
        error={!!error} 
      />

      {/* ── FILTER BAR ── */}
      {!loading && !error && orders.length > 0 && (
        <FilterBar 
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          priorityFilter={priorityFilter}
          setPriorityFilter={setPriorityFilter}
          onClearFilters={handleClearFilters}
        />
      )}

      {/* ── ORDERS TABLE ── */}
      <div style={{ 
        background: 'var(--surface)', 
        border: '1px solid var(--border)', 
        borderRadius: 'var(--radius-lg)', 
        overflow: 'hidden',
        boxShadow: 'var(--shadow)',
      }}>
        <div style={{ padding: '20px 28px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-primary)' }}>
            Recent Orders
            {!loading && !error && (
              <span style={{ marginLeft: 10, fontSize: 13, color: 'var(--text-muted)', fontWeight: 400 }}>
                Showing {filteredOrders.length} of {orders.length} {orders.length === 1 ? 'order' : 'orders'}
              </span>
            )}
          </h2>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border)' }}>
                {['Order ID', 'Customer', 'Product', 'Amount', 'Status', 'Date', 'Priority'].map(h => (
                  <th key={h} style={{ textAlign: 'left', padding: '12px 20px', fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>

              {/* LOADING STATE */}
              {loading && (
                Array.from({ length: 5 }).map((_, idx) => (
                  <SkeletonRow key={idx} />
                ))
              )}

              {/* ERROR STATE */}
              {!loading && error && (
                <ErrorState 
                  message={error} 
                  onRetry={loadOrders} 
                />
              )}

              {/* EMPTY STATE - NO ORDERS IN DATABASE */}
              {!loading && !error && orders.length === 0 && (
                <EmptyState 
                  type="no-orders" 
                  onClearFilters={loadOrders} 
                />
              )}

              {/* EMPTY STATE - NO FILTER MATCHES */}
              {!loading && !error && orders.length > 0 && filteredOrders.length === 0 && (
                <EmptyState 
                  type="no-results" 
                  onClearFilters={handleClearFilters} 
                />
              )}

              {/* SUCCESS STATE */}
              {!loading && !error && filteredOrders.length > 0 && (
                filteredOrders.map(order => (
                  <OrderRow 
                    key={order.id} 
                    order={order} 
                  />
                ))
              )}

            </tbody>
          </table>
        </div>
      </div>

      {/* Shimmer animation keyframes */}
      <style>{`
        @keyframes shimmer {
          0%   { background-position: -200% 0 }
          100% { background-position:  200% 0 }
        }
      `}</style>
    </div>
  )
}
