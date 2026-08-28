import React from 'react';
import { memo } from 'react';

/**
 * Fundamentals Tab component
 * Displays fundamental analysis data including inventory, COT, etc.
 */
export default function FundamentalsTab({ s, mh, pci, fetchInventory, loadInv, tsInv }) {
  return (
    <div className="fundamentals-tab">
      <div style={{ padding: '20px' }}>
        <h2>Nền tảng & Dòng tiền</h2>
        <div className="fundamentals-grid">
          <div className="metric-card">
            <h3>P&L (PK2)</h3>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
              {mh?.pk2Score !== undefined ? `${mh.pk2Score}/100` : 'N/A'}
            </div>
          </div>
          
          <div className="metric-card">
            <h3>Chỉ số P&L (PCI)</h3>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
              {pci !== undefined ? pci.toFixed(0) : 'N/A'}
            </div>
          </div>
          
          <div className="metric-card">
            <h3>Tồn kho</h3>
            <div style={{ fontSize: '1.25rem' }}>
              {tsInv && tsInv.length > 0 ? (
                <div>
                  {tsInv.map((item, index) => (
                    <div key={index} style={{ marginBottom: '8px' }}>
                      <span style={{ fontWeight: '600' }}>{item.label || 'Item'}:</span>
                      <span>{item.value !== undefined ? item.value.toLocaleString() : 'N/A'}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div>Đang tải dữ liệu tồn kho...</div>
              )}
            </div>
          </div>
          
          <div className="metric-card">
            <h3>COT Report</h3>
            <div style={{ fontSize: '1.25rem' }}>
              {s?.cot_change !== undefined ? (
                <div>
                  <span>Thay đổi COT:</span>
                  <span style={{ 
                    color: s.cot_change > 0 ? 'var(--green)' : s.cot_change < 0 ? 'var(--red)' : 'var(--muted)',
                    fontWeight: '600'
                  }}>
                    {s.cot_change.toFixed(0)}%
                  </span>
                </div>
              ) : (
                <div>Đang tải dữ liệu COT...</div>
              )}
            </div>
          </div>
          
          <div className="metric-card">
            <h3>LME Stocks</h3>
            <div style={{ fontSize: '1.25rem' }}>
              {s?.lme_stocks !== undefined ? (
                <div>
                  <span>LME Stocks:</span>
                  <span style={{ fontWeight: '600' }}>{s.lme_stocks.toLocaleString()}</span>
                </div>
              ) : (
                <div>Đang tải dữ liệu LME...</div>
              )}
            </div>
          </div>
          
          <button 
            onClick={fetchInventory} 
            disabled={loadInv}
            style={{
              marginTop: '20px',
              padding: '10px 20px',
              background: loadInv ? 'var(--card2)' : 'var(--primary)',
              color: loadInv ? 'var(--muted)' : 'white',
              border: 'none',
              borderRadius: '6px',
              fontSize: '0.9rem',
              cursor: loadInv ? 'default' : 'pointer'
            }}
          >
            {loadInv ? 'Đang tải...' : 'Cập nhật tồn kho'}
          </button>
        </div>
      </div>
    </div>
  );
}