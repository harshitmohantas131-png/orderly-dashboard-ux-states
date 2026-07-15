import React from 'react';

export default function SkeletonRow() {
  const columnWidths = [60, 120, 160, 80, 95, 90, 80];
  return (
    <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
      {columnWidths.map((w, i) => (
        <td key={i} style={{ padding: '16px 20px' }}>
          <div
            style={{
              width: w,
              height: 14,
              borderRadius: 6,
              background: 'linear-gradient(90deg, var(--surface-2) 25%, var(--border) 50%, var(--surface-2) 75%)',
              backgroundSize: '200% 100%',
              animation: 'shimmer 1.4s infinite linear',
            }}
          />
        </td>
      ))}
    </tr>
  );
}
