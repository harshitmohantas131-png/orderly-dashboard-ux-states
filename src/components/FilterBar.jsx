import React from 'react';

export default function FilterBar({
  searchQuery,
  setSearchQuery,
  statusFilter,
  setStatusFilter,
  priorityFilter,
  setPriorityFilter,
  onClearFilters
}) {
  const isDirty = searchQuery !== '' || statusFilter !== 'All' || priorityFilter !== 'All';

  const selectStyle = {
    background: 'var(--surface-2)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius)',
    color: 'var(--text-primary)',
    padding: '10px 16px',
    fontSize: 14,
    outline: 'none',
    cursor: 'pointer',
    fontFamily: 'var(--font)',
    transition: 'border-color 0.2s, box-shadow 0.2s',
  };

  return (
    <div style={{
      display: 'flex',
      flexWrap: 'wrap',
      gap: 12,
      marginBottom: 24,
      alignItems: 'center',
      justifyContent: 'space-between',
    }}>
      {/* Filters Left Group */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 12,
        flex: 1,
        minWidth: 280,
      }}>
        {/* Search Input */}
        <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
          <span style={{
            position: 'absolute',
            left: 14,
            top: '50%',
            transform: 'translateY(-50%)',
            fontSize: 14,
            color: 'var(--text-secondary)',
            pointerEvents: 'none',
          }}>
            🔍
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search by ID, customer, or product..."
            style={{
              width: '100%',
              background: 'var(--surface-2)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius)',
              color: 'var(--text-primary)',
              padding: '10px 16px 10px 40px',
              fontSize: 14,
              outline: 'none',
              fontFamily: 'var(--font)',
              transition: 'border-color 0.2s, box-shadow 0.2s',
            }}
            onFocus={e => {
              e.currentTarget.style.borderColor = 'var(--accent)';
              e.currentTarget.style.boxShadow = '0 0 0 2px var(--accent-glow)';
            }}
            onBlur={e => {
              e.currentTarget.style.borderColor = 'var(--border)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          />
        </div>

        {/* Status Dropdown */}
        <select
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value)}
          style={selectStyle}
          onFocus={e => e.currentTarget.style.borderColor = 'var(--accent)'}
          onBlur={e => e.currentTarget.style.borderColor = 'var(--border)'}
        >
          <option value="All">All Statuses</option>
          <option value="Delivered">Delivered</option>
          <option value="Shipped">Shipped</option>
          <option value="Processing">Processing</option>
          <option value="Pending">Pending</option>
          <option value="Cancelled">Cancelled</option>
        </select>

        {/* Priority Dropdown */}
        <select
          value={priorityFilter}
          onChange={e => setPriorityFilter(e.target.value)}
          style={selectStyle}
          onFocus={e => e.currentTarget.style.borderColor = 'var(--accent)'}
          onBlur={e => e.currentTarget.style.borderColor = 'var(--border)'}
        >
          <option value="All">All Priorities</option>
          <option value="High">High Priority</option>
          <option value="Medium">Medium Priority</option>
          <option value="Low">Low Priority</option>
        </select>
      </div>

      {/* Clear Filters CTA on right */}
      {isDirty && (
        <button
          onClick={onClearFilters}
          style={{
            background: 'transparent',
            border: '1px dashed var(--text-muted)',
            borderRadius: 'var(--radius)',
            color: 'var(--text-secondary)',
            padding: '10px 16px',
            fontSize: 13,
            fontWeight: 500,
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.borderColor = 'var(--accent)';
            e.currentTarget.style.color = 'var(--text-primary)';
            e.currentTarget.style.background = 'var(--accent-dim)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.borderColor = 'var(--text-muted)';
            e.currentTarget.style.color = 'var(--text-secondary)';
            e.currentTarget.style.background = 'transparent';
          }}
        >
          ✕ Reset Filters
        </button>
      )}
    </div>
  );
}
