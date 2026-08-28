import React from 'react';

export default function TradingViewWidget({ symbol, height, ...props }) {
  return (
    <div style={{ 
      border: '1px solid var(--border)', 
      borderRadius: '8px', 
      overflow: 'hidden',
      height: height || 300
    }}>
      <div style={{ 
        padding: '20px', 
        textAlign: 'center', 
        color: 'var(--muted)'
      }}>
        TradingView Widget: {symbol || 'OANDA:XCUUSD'}
        <div style={{ marginTop: '10px', fontSize: '0.9rem' }}>
          Chiều cao: {height || 300}px
        </div>
      </div>
    </div>
  );
}