import React from 'react';

export default function OrderRow({ order }) {
  const STATUS_CONFIG = {
    Delivered:  { color: 'var(--green)', bg: 'var(--green-dim)',  dot: 'var(--green)' },
    Shipped:    { color: 'var(--blue)',  bg: 'var(--blue-dim)',   dot: 'var(--blue)' },
    Processing: { color: 'var(--accent)', bg: 'var(--accent-dim)', dot: 'var(--accent)' },
    Pending:    { color: 'var(--purple)', bg: 'var(--purple-dim)', dot: 'var(--purple)' },
    Cancelled:  { color: 'var(--red)',    bg: 'var(--red-dim)',    dot: 'var(--red)' },
  };

  const PRIORITY_CONFIG = {
    High:   { color: '#f43f5e', bg: 'rgba(244, 63, 94, 0.12)',  label: 'High' },
    Medium: { color: '#eab308', bg: 'rgba(234, 179, 8, 0.12)',  label: 'Medium' },
    Low:    { color: '#94a3b8', bg: 'rgba(148, 163, 184, 0.12)', label: 'Low' },
  };

  const s = STATUS_CONFIG[order.status] || STATUS_CONFIG.Pending;
  const p = PRIORITY_CONFIG[order.priority] || PRIORITY_CONFIG.Medium;

  return (
    <tr
      style={{
        borderBottom: '1px solid var(--border-subtle)',
        transition: 'background 0.15s ease',
      }}
      onMouseEnter={e => e.currentTarget.style.background = 'var(--surface-2)'}
      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
    >
      {/* Order ID */}
      <td style={{
        padding: '15px 20px',
        fontFamily: 'var(--mono)',
        fontSize: 12,
        color: 'var(--accent)',
        fontWeight: 600,
      }}>
        {order.id}
      </td>
      {/* Customer Name */}
      <td style={{
        padding: '15px 20px',
        color: 'var(--text-primary)',
        fontWeight: 500,
      }}>
        {order.customer}
      </td>
      {/* Product */}
      <td style={{
        padding: '15px 20px',
        color: 'var(--text-secondary)',
        maxWidth: 180,
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
      }}>
        {order.product}
      </td>
      {/* Amount */}
      <td style={{
        padding: '15px 20px',
        fontWeight: 600,
        color: 'var(--text-primary)',
        fontFamily: 'var(--mono)',
        fontSize: 13,
      }}>
        ₹{order.amount.toLocaleString('en-IN')}
      </td>
      {/* Status */}
      <td style={{ padding: '15px 20px' }}>
        <span style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
          background: s.bg,
          color: s.color,
          padding: '4px 10px',
          borderRadius: 20,
          fontSize: 11,
          fontWeight: 600,
        }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: s.dot }} />
          {order.status}
        </span>
      </td>
      {/* Order Date */}
      <td style={{
        padding: '15px 20px',
        color: 'var(--text-secondary)',
        fontSize: 13,
      }}>
        {order.date}
      </td>
      {/* Priority Flag */}
      <td style={{ padding: '15px 20px' }}>
        <span style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: p.bg,
          color: p.color,
          padding: '4px 10px',
          borderRadius: 6,
          fontSize: 11,
          fontWeight: 600,
          border: `1px solid ${p.color}33`,
        }}>
          {p.label}
        </span>
      </td>
    </tr>
  );
}
