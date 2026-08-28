import React, { useState, useMemo } from 'react';
import Layout from '../components/Layout';

export default function Index() {
  const [tab, setTab] = useState(0);
  const [priceData, setPriceData] = useState({
    comex: 6.07,
    comex_chg_pct: 0.5,
    comex_chg: 0.03,
    fear_greed: 58,
    dxy_chg: -0.2,
    dxy: 99.8,
    rsi_h4: 68,
    sl: 5.72,
    tp1: 6.32,
    tp2: 6.58,
    prev_high: 6.12,
    prev_low: 5.89,
    session_vol: 91000,
    avg_vol: 105000,
    cot_change: 1.5,
    cot_signal: 'Bullish',
    inv_trend: 'up',
    lme_stocks: 100000,
    mm_long: 120000,
    comm_short: 80000,
    syncVer: 1,
    regime: 'risk_on',
    risk_level: 'low',
    ti: { pk1Score: 65, pk1Col: 'var(--amber)' },
    mh: { pk2Score: 60, pk2Col: 'var(--amber)' },
    stress: { bsRisk: 30, sevCol: 'var(--amber)' },
    atr: 0.12
  });
  const [verdict, setVerdict] = useState({ final: 70, verdictLabel: 'Tích cực', verdictCol: 'var(--green)' });
  const [news, setNews] = useState([
    { 
      title: 'Copper prices rise on supply concerns', 
      content: 'Copper prices increased today due to worries about supply disruptions in major producing countries. Analysts predict further gains if the trend continues.', 
      source: 'Reuters', 
      date: '2026-08-28',
      direction: 'bullish'
    },
    { 
      title: 'Global demand for copper shows signs of weakening', 
      content: 'Recent data indicates that global demand for copper may be slowing down, which could put downward pressure on prices in the coming weeks.', 
      source: 'Bloomberg', 
      date: '2026-08-27',
      direction: 'bearish'
    },
    { 
      title: 'New copper mine opens in Australia', 
      content: 'A new copper mine has opened in Western Australia, which is expected to add significant supply to the market over the next year.', 
      source: 'MINING.COM', 
      date: '2026-08-26',
      direction: 'neutral'
    }
  ]);

  // Mock data for other props that tabs might need
  const ti = priceData.ti;
  const mh = priceData.mh;
  const ew = { wave: 3, trend: 'bullish', failure: false };
  const vsa = { meta: { short: 'Accumulation' }, volume: 1200000, spread: 1.2 };
  const wyckoff = { phase: 'Accumulation', position: 'Low', volume_trend: 'Increasing' };
  const bsEvents = [
    { region: 'Chile', event: 'Đình công mỏ Escondida', impact: 72, bsType: 'acute', col: 'var(--red)', date: '2026-08-20' },
    { region: 'Peru', event: 'Bất ổn Las Bambas', impact: 65, bsType: 'acute', col: 'var(--orange)', date: '2026-08-15' }
  ];
  const weights = { technical: 0.3, fundamental: 0.25, macro: 0.2, sentiment: 0.1, blackswan: 0.15 };
  const stress = priceData.stress;
  const sigLabel = bias >= 70 ? '🚀 LONG SETUP' : bias >= 55 ? '⏳ TRUNG LẬP' : '🛑 KHÔNG GIAO DỊCH';
  const sigCol = bias >= 70 ? 'var(--green)' : bias >= 55 ? 'var(--amber)' : 'var(--red)';
  const bias = 65; // mock value

  return (
    <Layout 
      tab={tab} 
      onTabChange={setTab} 
      priceData={priceData} 
      verdict={verdict} 
      // We hope that Layout passes the necessary props to each tab
      // including news to the verdict tab
    />
  );
}