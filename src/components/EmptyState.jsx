import React from 'react';

export default function EmptyState({ type = 'no-orders', onClearFilters }) {
  const isFilterEmpty = type === 'no-results';

  return (
    <tr>
      <td colSpan={7}>
        <div style={{
          padding: '70px 40px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 20,
          textAlign: 'center',
          background: 'rgba(24, 28, 39, 0.4)',
          borderRadius: '0 0 var(--radius-lg) var(--radius-lg)',
        }}>
          {/* Animated Icon Container */}
          <div style={{
            width: 72,
            height: 72,
            borderRadius: '50%',
            background: 'var(--surface-2)',
            border: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 32,
            boxShadow: 'var(--shadow)',
            animation: 'float 4s ease-in-out infinite',
          }}>
            {isFilterEmpty ? '🔍' : '📦'}
          </div>

          {/* Heading */}
          <div style={{
            fontSize: 20,
            fontWeight: 700,
            color: 'var(--text-primary)',
            letterSpacing: '-0.3px',
          }}>
            {isFilterEmpty ? 'No matching orders found' : 'No orders in system'}
          </div>

          {/* Subtitle / Description */}
          <p style={{
            color: 'var(--text-secondary)',
            maxWidth: 360,
            fontSize: 14,
            lineHeight: 1.6,
          }}>
            {isFilterEmpty 
              ? 'Your active search or filter configuration did not yield any results. Try adjusting the search query or status filter.'
              : 'There are currently no orders logged in the system database. Check back later or start by adding a new order.'
            }
          </p>

          {/* CTA Button */}
          {isFilterEmpty ? (
            <button
              onClick={onClearFilters}
              style={{
                marginTop: 8,
                padding: '10px 24px',
                background: 'var(--accent)',
                border: 'none',
                borderRadius: 'var(--radius)',
                color: '#000',
                fontSize: 13,
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'transform 0.2s, opacity 0.2s',
                boxShadow: '0 4px 12px rgba(245, 158, 11, 0.2)',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.opacity = '0.9';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.opacity = '1';
              }}
            >
              Clear Active Filters
            </button>
          ) : (
            <button
              onClick={onClearFilters} // In this context, it will act as a reload/refresh CTA
              style={{
                marginTop: 8,
                padding: '10px 24px',
                background: 'transparent',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius)',
                color: 'var(--text-primary)',
                fontSize: 13,
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'background 0.2s, border-color 0.2s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'var(--surface-2)';
                e.currentTarget.style.borderColor = 'var(--text-secondary)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.borderColor = 'var(--border)';
              }}
            >
              Refresh Dashboard
            </button>
          )}

          {/* CSS Animation style block */}
          <style>{`
            @keyframes float {
              0% { transform: translateY(0px); }
              50% { transform: translateY(-8px); }
              100% { transform: translateY(0px); }
            }
          `}</style>
        </div>
      </td>
    </tr>
  );
}
