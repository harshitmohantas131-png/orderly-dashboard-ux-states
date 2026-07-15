import React from 'react';

export default function MetricsCards({ orders = [], loading = false, error = false }) {
  // Calculations
  const activeOrders = orders.filter(o => o.status !== 'Cancelled');
  const totalRevenue = activeOrders.reduce((sum, o) => sum + o.amount, 0);
  const totalCount = orders.length;
  
  const statusCounts = {
    Delivered: orders.filter(o => o.status === 'Delivered').length,
    Shipped: orders.filter(o => o.status === 'Shipped').length,
    Processing: orders.filter(o => o.status === 'Processing').length,
    Pending: orders.filter(o => o.status === 'Pending').length,
    Cancelled: orders.filter(o => o.status === 'Cancelled').length,
  };

  const delivered = statusCounts.Delivered;
  const pendingOrProcessing = statusCounts.Pending + statusCounts.Processing;
  
  const deliveryRate = totalCount > 0 ? Math.round((delivered / totalCount) * 100) : 0;

  // Mini Shimmer Component for loading states
  const ValueShimmer = () => (
    <div style={{
      width: '120px',
      height: '28px',
      borderRadius: '6px',
      background: 'linear-gradient(90deg, var(--surface-2) 25%, var(--border) 50%, var(--surface-2) 75%)',
      backgroundSize: '200% 100%',
      animation: 'shimmer 1.4s infinite linear',
      marginTop: '4px',
    }} />
  );

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
      gap: 16,
      marginBottom: 32,
    }}>
      {/* 1. Total Revenue Card */}
      <div style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)',
        padding: '24px 28px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <span style={{ fontSize: 13, color: 'var(--text-secondary)', fontWeight: 500 }}>Total Revenue</span>
          <span style={{ fontSize: 20 }}>💰</span>
        </div>
        {loading ? (
          <ValueShimmer />
        ) : error ? (
          <div style={{ fontSize: 20, color: 'var(--text-muted)', fontFamily: 'var(--mono)' }}>—</div>
        ) : (
          <div style={{ fontSize: 28, fontWeight: 700, color: 'var(--accent)', fontFamily: 'var(--mono)' }}>
            ₹{totalRevenue.toLocaleString('en-IN')}
          </div>
        )}
        <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 8 }}>
          Excluding cancelled orders
        </div>
      </div>

      {/* 2. Delivered / Fulfillment Rate Card */}
      <div style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)',
        padding: '24px 28px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <span style={{ fontSize: 13, color: 'var(--text-secondary)', fontWeight: 500 }}>Fulfillment Rate</span>
          <span style={{ fontSize: 20 }}>✅</span>
        </div>
        {loading ? (
          <ValueShimmer />
        ) : error ? (
          <div style={{ fontSize: 20, color: 'var(--text-muted)', fontFamily: 'var(--mono)' }}>—</div>
        ) : (
          <div style={{ fontSize: 28, fontWeight: 700, color: 'var(--green)', fontFamily: 'var(--mono)' }}>
            {deliveryRate}%
          </div>
        )}
        <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 8 }}>
          {loading ? '—' : `${delivered} of ${totalCount} shipped items`}
        </div>
      </div>

      {/* 3. Needs Attention Card */}
      <div style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)',
        padding: '24px 28px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <span style={{ fontSize: 13, color: 'var(--text-secondary)', fontWeight: 500 }}>Needs Attention</span>
          <span style={{ fontSize: 20 }}>⏳</span>
        </div>
        {loading ? (
          <ValueShimmer />
        ) : error ? (
          <div style={{ fontSize: 20, color: 'var(--text-muted)', fontFamily: 'var(--mono)' }}>—</div>
        ) : (
          <div style={{ fontSize: 28, fontWeight: 700, color: 'var(--purple)', fontFamily: 'var(--mono)' }}>
            {pendingOrProcessing}
          </div>
        )}
        <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 8 }}>
          Pending & processing status
        </div>
      </div>

      {/* 4. Total Volume & Status Breakdown */}
      <div style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)',
        padding: '20px 24px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <span style={{ fontSize: 13, color: 'var(--text-secondary)', fontWeight: 500 }}>Total Volume</span>
          <span style={{ fontSize: 18 }}>📦</span>
        </div>
        {loading ? (
          <ValueShimmer />
        ) : error ? (
          <div style={{ fontSize: 20, color: 'var(--text-muted)', fontFamily: 'var(--mono)' }}>—</div>
        ) : (
          <div style={{ fontSize: 24, fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'var(--mono)', display: 'flex', alignItems: 'baseline', gap: 6 }}>
            {totalCount}
            <span style={{ fontSize: 12, fontWeight: 500, color: 'var(--text-secondary)' }}>orders</span>
          </div>
        )}
        
        {/* Status breakdown bar/pills */}
        {!loading && !error && totalCount > 0 && (
          <div style={{
            display: 'flex',
            gap: 4,
            marginTop: 8,
            fontSize: 10,
            fontWeight: 600,
            flexWrap: 'wrap',
          }}>
            {statusCounts.Delivered > 0 && (
              <span style={{ color: 'var(--green)', background: 'var(--green-dim)', padding: '2px 6px', borderRadius: 4 }}>
                Del {statusCounts.Delivered}
              </span>
            )}
            {statusCounts.Shipped > 0 && (
              <span style={{ color: 'var(--blue)', background: 'var(--blue-dim)', padding: '2px 6px', borderRadius: 4 }}>
                Ship {statusCounts.Shipped}
              </span>
            )}
            {statusCounts.Processing > 0 && (
              <span style={{ color: 'var(--accent)', background: 'var(--accent-dim)', padding: '2px 6px', borderRadius: 4 }}>
                Proc {statusCounts.Processing}
              </span>
            )}
            {statusCounts.Pending > 0 && (
              <span style={{ color: 'var(--purple)', background: 'var(--purple-dim)', padding: '2px 6px', borderRadius: 4 }}>
                Pend {statusCounts.Pending}
              </span>
            )}
            {statusCounts.Cancelled > 0 && (
              <span style={{ color: 'var(--red)', background: 'var(--red-dim)', padding: '2px 6px', borderRadius: 4 }}>
                Can {statusCounts.Cancelled}
              </span>
            )}
          </div>
        )}
        {(!loading && !error && totalCount === 0) && (
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 8 }}>
            No orders logged in system
          </div>
        )}
      </div>
    </div>
  );
}
