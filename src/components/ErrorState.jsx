import React, { useState } from 'react';

export default function ErrorState({ message, onRetry }) {
  const [retrying, setRetrying] = useState(false);

  const handleRetry = () => {
    setRetrying(true);
    // Simple delay to make Retry animation feel organic
    setTimeout(() => {
      onRetry();
      setRetrying(false);
    }, 600);
  };

  // Determine error characteristics
  const is503 = message && message.includes('503');
  const isNetwork = message && (message.toLowerCase().includes('network') || message.toLowerCase().includes('fetch'));

  let errorTitle = 'Data Sync Failure';
  let errorSub = 'The application encountered an issue while communicating with the remote server.';
  let actionAdvice = 'Please wait a moment and try refreshing the dashboard again. If the issue persists, contact platform support.';
  let icon = '❌';

  if (is503) {
    errorTitle = 'Service Temporarily Offline (503)';
    errorSub = 'Our database service is currently undergoing scheduled maintenance or experiencing high traffic load.';
    actionAdvice = 'We are automatically trying to re-establish connection. You can also manually retry below.';
    icon = '🛠️';
  } else if (isNetwork) {
    errorTitle = 'Network Connection Lost';
    errorSub = 'Unable to establish a secure link to the Orderly servers. You may be offline or behind a strict firewall.';
    actionAdvice = 'Check your Wi-Fi, internet settings, or try disabling VPN connections before retrying.';
    icon = '📡';
  }

  return (
    <tr>
      <td colSpan={7}>
        <div style={{
          padding: '64px 32px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 20,
          textAlign: 'center',
          background: 'rgba(239, 68, 68, 0.03)',
          borderRadius: '0 0 var(--radius-lg) var(--radius-lg)',
        }}>
          {/* Error Icon container with gentle pulse */}
          <div style={{
            width: 72,
            height: 72,
            borderRadius: '50%',
            background: 'var(--red-dim)',
            border: '1px solid rgba(239, 68, 68, 0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 32,
            animation: 'pulse-glow 2s infinite ease-in-out',
          }}>
            {icon}
          </div>

          <div>
            {/* Error Title */}
            <h3 style={{
              fontSize: 18,
              fontWeight: 700,
              color: 'var(--red)',
              marginBottom: 8,
              letterSpacing: '-0.3px',
            }}>
              {errorTitle}
            </h3>
            {/* Short Subheading */}
            <p style={{
              color: 'var(--text-primary)',
              fontSize: 14,
              fontWeight: 500,
              maxWidth: 480,
              margin: '0 auto 8px',
            }}>
              {errorSub}
            </p>
            {/* Actionable Advice */}
            <p style={{
              color: 'var(--text-secondary)',
              fontSize: 13,
              maxWidth: 440,
              margin: '0 auto',
              lineHeight: 1.5,
            }}>
              {actionAdvice}
            </p>
          </div>

          {/* Technical Diagnostics Box */}
          {message && (
            <div style={{
              background: 'var(--surface-2)',
              border: '1px solid var(--border)',
              borderRadius: 8,
              padding: '12px 20px',
              maxWidth: 500,
              textAlign: 'left',
              width: '100%',
            }}>
              <div style={{
                fontSize: 11,
                textTransform: 'uppercase',
                color: 'var(--text-muted)',
                fontWeight: 600,
                letterSpacing: '0.05em',
                marginBottom: 6,
              }}>
                Diagnostic Log
              </div>
              <pre style={{
                color: 'var(--text-secondary)',
                fontSize: 12,
                fontFamily: 'var(--mono)',
                margin: 0,
                overflowX: 'auto',
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-all',
              }}>
                {message}
              </pre>
            </div>
          )}

          {/* Action CTA Retry Button */}
          <button
            onClick={handleRetry}
            disabled={retrying}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              marginTop: 8,
              padding: '10px 24px',
              background: 'var(--red)',
              border: 'none',
              borderRadius: 'var(--radius)',
              color: '#fff',
              fontSize: 13,
              fontWeight: 600,
              cursor: retrying ? 'not-allowed' : 'pointer',
              transition: 'transform 0.2s, background-color 0.2s',
              opacity: retrying ? 0.75 : 1,
              boxShadow: '0 4px 12px rgba(239, 68, 68, 0.2)',
            }}
            onMouseEnter={e => {
              if (!retrying) {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.backgroundColor = '#dc2626';
              }
            }}
            onMouseLeave={e => {
              if (!retrying) {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.backgroundColor = 'var(--red)';
              }
            }}
          >
            <span style={{
              display: 'inline-block',
              animation: retrying ? 'spin 0.6s linear infinite' : 'none',
            }}>
              ↻
            </span>
            {retrying ? 'Connecting...' : 'Try Again'}
          </button>

          {/* CSS Styles */}
          <style>{`
            @keyframes pulse-glow {
              0% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.2); }
              70% { box-shadow: 0 0 0 10px rgba(239, 68, 68, 0); }
              100% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0); }
            }
            @keyframes spin {
              from { transform: rotate(0deg); }
              to { transform: rotate(360deg); }
            }
          `}</style>
        </div>
      </td>
    </tr>
  );
}
