import React from 'react';
import { memo } from 'react';

/**
 * Trend Tab component - Simplified version
 */
export default function TrendTab({ s, ew, vsa, ti, mh, verdict, bias, sigLabel, sigCol }) {
  return (
    <div className="trend-tab">
      <div style={{ padding: '20px' }}>
        <h2>Xu hướng & Mô hình</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
          <div className="card">
            <h3>Elliott Wave</h3>
            <p><strong>Wave:</strong> W{ew?.wave || '—'}</p>
            <p><strong>Trend:</strong> {ew?.trend?.toUpperCase() || 'N/A'}</p>
            <p><strong>Failure:</strong> {ew?.failure ? 'Có' : 'Không'}</p>
          </div>
          
          <div className="card">
            <h3>VSA Analysis</h3>
            <p><strong>Signal:</strong> {vsa?.meta?.short || 'N/A'}</p>
            <p><strong>Bullish:</strong> {vsa?.bullish ? 'Có' : 'Không'}</p>
            <p><strong>Bearish:</strong> {vsa?.bearish ? 'Có' : 'Không'}</p>
          </div>
          
          <div className="card">
            <h3>Technical (PK1)</h3>
            <p><strong>PK1 Score:</strong> {ti?.pk1Score !== undefined ? `${ti.pk1Score}/100` : 'N/A'}</p>
            <p><strong>RSI H4:</strong> {s?.rsi_h4 !== undefined ? s.rsi_h4.toFixed(1) : 'N/A'}</p>
            <p><strong>MACD:</strong> {ti?.macd !== undefined ? ti.macd.toFixed(3) : 'N/A'}</p>
          </div>
          
          <div className="card">
            <h3>Fundamental (PK2)</h3>
            <p><strong>PK2 Score:</strong> {mh?.pk2Score !== undefined ? `${mh.pk2Score}/100` : 'N/A'}</p>
            <p><strong>COT Signal:</strong> {s?.cot_signal || 'N/A'}</p>
            <p><strong>Inventory Trend:</strong> {s?.inv_trend?.toUpperCase() || 'N/A'}</p>
          </div>
          
          <div className="card">
            <h3>Verdict & Bias</h3>
            <p><strong>Verdict:</strong> {verdict?.final !== undefined ? `${verdict.final}/100` : 'N/A'}</p>
            <p><strong>Label:</strong> {verdict?.verdictLabel || 'N/A'}</p>
            <p><strong>Bias:</strong> {bias !== undefined ? `${bias}/100` : 'N/A'}</p>
            <p><strong>Signal:</strong> {sigLabel || 'N/A'}</p>
          </div>
          
          <div className="card">
            <h3>Market Regime</h3>
            <p><strong>Regime:</strong> {s?.regime || 'N/A'}</p>
            <p><strong>Risk Level:</strong> {s?.risk_level?.toUpperCase() || 'N/A'}</p>
            <p><strong>DXY Change:</strong> {s?.dxy_chg !== undefined ? `${s.dxy_chg.toFixed(2)}%` : 'N/A'}</p>
          </div>
        </div>
      </div>
    </div>
  );
}