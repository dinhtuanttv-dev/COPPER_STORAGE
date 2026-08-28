import React from 'react';
import { memo, useMemo } from 'react';
import SmartNewsFilter from './SmartNewsFilter';

export default function VerdictProElite({ s, ew, vsa, wyckoff, mh, verdict, atr, blackSwans, news }) {
  return (
    <div style={{ padding: '20px' }}>
      <h2>Verdict Pro Elite</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
        <div style={{ border: '1px solid var(--border)', borderRadius: '8px', padding: '16px' }}>
          <h3>Verdict Score</h3>
          <div style={{ fontSize: '2.5rem', fontWeight: 'bold', textAlign: 'center' }}>
            {verdict?.final !== undefined ? `${verdict.final}` : '—'}/100
          </div>
          <p style={{ textAlign: 'center', color: 'var(--muted)' }}>{verdict?.verdictLabel || 'N/A'}</p>
        </div>
        
        <div style={{ border: '1px solid var(--border)', borderRadius: '8px', padding: '16px' }}>
          <h3>Elliott Wave</h3>
          <p><strong>Wave:</strong> W{ew?.wave || '—'}</p>
          <p><strong>Trend:</strong> {ew?.trend?.toUpperCase() || 'N/A'}</p>
          <p><strong>Failure:</strong> {ew?.failure ? 'Yes' : 'No'}</p>
        </div>
        
        <div style={{ border: '1px solid var(--border)', borderRadius: '8px', padding: '16px' }}>
          <h3>VSA Analysis</h3>
          <p><strong>Signal:</strong> {vsa?.meta?.short || 'N/A'}</p>
          <p><strong>Volume:</strong> {vsa?.volume !== undefined ? vsa.volume.toLocaleString() : 'N/A'}</p>
          <p><strong>Spread:</strong> {vsa?.spread !== undefined ? vsa.spread.toFixed(2) : 'N/A'}</p>
        </div>
        
        <div style={{ border: '1px solid var(--border)', borderRadius: '8px', padding: '16px' }}>
          <h3>Wyckoff Phase</h3>
          <p><strong>Phase:</strong> {wyckoff?.phase || 'N/A'}</p>
          <p><strong>Price Position:</strong> {wyckoff?.position || 'N/A'}</p>
          <p><strong>Volume Trend:</strong> {wyckoff?.volume_trend || 'N/A'}</p>
        </div>
        
        <div style={{ border: '1px solid var(--border)', borderRadius: '8px', padding: '16px' }}>
          <h3>Black Swan Events</h3>
          {blackSwans && blackSwans.length > 0 ? (
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {blackSwans.slice(0, 3).map((event, index) => (
                <li key={index} style={{ 
                  marginBottom: '12px', 
                  padding: '8px', 
                  background: 'var(--card2)', 
                  borderRadius: '4px',
                  borderLeft: `3px solid ${event.col || 'var(--amber)'}`
                }}>
                  <strong>{event.region || event.event}</strong><br/>
                  <small style={{ color: 'var(--muted)' }}>Impact: {event.impact || 0}/100</small>
                </li>
              ))}
            </ul>
          ) : (
            <p>Không có sự kiện Black Swan nào</p>
          )}
        </div>
        
        <div style={{ border: '1px solid var(--border)', borderRadius: '8px', padding: '16px' }}>
          <h3>Technical & Fundamental</h3>
          <p><strong>PK1 Score:</strong> {s?.ti?.pk1Score !== undefined ? `${s.ti.pk1Score}/100` : 'N/A'}</p>
          <p><strong>PK2 Score:</strong> {mh?.pk2Score !== undefined ? `${mh.pk2Score}/100` : 'N/A'}</p>
          <p><strong>Bias:</strong> {bias !== undefined ? `${bias}/100` : 'N/A'}</p>
        </div>
        
        <div style={{ border: '1px solid var(--border)', borderRadius: '8px', padding: '16px' }}>
          <h3>🧠 AI-Powered News Filter</h3>
          <SmartNewsFilter news={news} />
        </div>
      </div>
    </div>
  );
}