import { memo, useMemo, useState, useCallback, useEffect } from 'react';
import { useMarketVerdict } from '../hooks/useMarketVerdict';
import { useSessionStats } from '../hooks/useSessionStats';
import TradingViewWidget from './TradingViewWidget';
import DecisionClock from './DecisionClock';
import SessionHeatmap from './SessionHeatmap';
import TrapZoneWidget from './TrapZoneWidget';

function Card({ children, glow, style = {} }) {
  return (
    <div style={{
      background: 'var(--card)', border: `1px solid ${glow || 'var(--border)'}`,
      borderRadius: 12, padding: '13px 15px',
      boxShadow: glow ? `0 0 20px ${glow}15` : 'none', ...style,
    }}>{children}</div>
  );
}

const ActionBanner = memo(function ActionBanner({ verdict, bias, sigLabel, sigCol, setup }) {
  const [copied, setCopied] = useState(false);
  const finalOk = Number.isFinite(verdict?.final);
  const biasOk = Number.isFinite(bias);

  const handleCopy = useCallback(async () => {
    const text = [
      `COPPER SETUP — ${sigLabel}`,
      `Verdict: ${finalOk ? verdict.final : '—'}/100 · Bias: ${biasOk ? bias : '—'}/100`,
      `Entry: $${setup.comex?.toFixed?.(3) ?? '—'}`,
      `SL: $${setup.sl ?? '—'}  TP1: $${setup.tp1 ?? '—'}  TP2: $${setup.tp2 ?? '—'}`,
    ].join('\n');
    try { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 1800); }
    catch { /* bỏ qua nếu clipboard bị chặn */ }
  }, [verdict, bias, sigLabel, setup, finalOk, biasOk]);

  return (
    <Card glow={sigCol}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: 200 }}>
          <div style={{ fontSize: 13, fontWeight: 800, color: sigCol, marginBottom: 8 }}>{sigLabel}</div>
          {!finalOk && (
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 9, color: 'var(--red,#E5484D)', background: 'rgba(229,72,77,0.12)', borderRadius: 5, padding: '3px 8px', marginBottom: 6 }}>
              ⚠️ Verdict đang lỗi tính toán (NaN) — xem tab Verdict
            </div>
          )}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 32, fontWeight: 800, color: sigCol, lineHeight: 1 }}>{finalOk ? verdict.final : '—'}</span>
          <span style={{ fontSize: 11, color: 'var(--muted)' }}>/100 · Bias {biasOk ? bias : '—'}</span>
        </div>
        <div style={{ background: 'var(--border)', borderRadius: 5, height: 8, overflow: 'hidden', marginTop: 6 }}>
          <div style={{ width: `${finalOk ? Math.max(0, Math.min(100, verdict.final)) : 0}%`, height: '100%', background: sigCol }} />
        </div>
      </div>
    </Card>
  );
}

function DriverBreakdown({ drivers, summary }) {
  if (!drivers || drivers.length === 0) {
    return (
      <div style={{ fontSize: 10, color: 'var(--muted)' }}>Đang tải phân rã driver...</div>
    );
  }
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div style={{ fontSize: 11, fontWeight: 700, marginBottom: 4 }}>📊 PHÂN RÃ DRIVER</div>
      <div style={{ fontSize: 10, color: 'var(--muted)', marginBottom: 4 }}>{summary}</div>
      {drivers.map((d, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 8px', background: 'var(--card2)', borderRadius: 6 }}>
          <div style={{ fontSize: 9, width: 80, color: 'var(--muted)' }}>{d.label}</div>
          <div style={{ flex: 1, background: 'var(--border)', borderRadius: 4, height: 8, overflow: 'hidden' }}>
            <div style={{ 
              width: `${Math.max(0, Math.min(100, 50 + d.contribution))}%`, 
              height: '100%', 
              background: d.contribution >= 0 ? 'var(--green)' : 'var(--red)'
            }} />
          </div>
          <div style={{ fontSize: 9, width: 40, textAlign: 'right' }}>
            {d.contribution >= 0 ? `+${d.contribution}` : d.contribution}
          </div>
        </div>
      ))}
    </div>
  );
}

function BlackSwanTimeline({ bsEvents }) {
  if (!bsEvents || bsEvents.length === 0) {
    return (
      <div style={{ fontSize: 10, color: 'var(--muted)' }}>Không có sự kiện Black Swan nào</div>
    );
  }
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div style={{ fontSize: 11, fontWeight: 700, marginBottom: 4 }}>📉 ĐỘI NGƯỜI ĐẶC BIỆT (BLACK SWAN)</div>
      {bsEvents.map((event, i) => (
        <div key={i} style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: 8, 
          padding: '8px 12px', 
          background: 'var(--card2)', 
          borderRadius: 8,
          borderLeft: `3px solid ${event.col || 'var(--amber)'}`
        }}>
          <div style={{ flex: 1, fontSize: 10 }}>
            <div style={{ fontWeight: 600, marginBottom: 2 }}>{event.region || event.event}</div>
            <div style={{ fontSize: 9, color: 'var(--muted)' }}>{event.impact}/100 · {event.bsType}</div>
            <div style={{ fontSize: 8, color: 'var(--muted)', marginTop: 4 }}>{event.date || ''}</div>
          </div>
          <div style={{ fontSize: 12, fontWeight: 800, color: event.col || 'var(--amber)' }}>{event.impact}</div>
        </div>
      ))}
    </div>
  );
}
function NewsFilter({ news, loadNews, onRefresh }) {
  const [activeTags, setActiveTags] = useState(new Set());
  const [filtered, setFiltered] = useState([]);

  const toggle = useCallback((tag) => {
    setActiveTags(prev => {
      const next = new Set(prev);
      if (next.has(tag)) {
        next.delete(tag);
        if (next.size === 0) {
          setFiltered(news);
          return next;
        }
      } else {
        next.add(tag);
      }
      setFiltered(news.filter(n => n.tags?.some(t => activeTags.has(t))));
      return next;
    });
  }, [news, activeTags]);

  useEffect(() => {
    if (activeTags.size === 0) {
      setFiltered(news);
    } else {
      setFiltered(news.filter(n => n.tags?.some(t => activeTags.has(t))));
    }
  }, [news, activeTags]);

  const allTags = useMemo(() => {
    const tagsSet = new Set();
    news?.forEach(n => {
      n.tags?.forEach(tag => tagsSet.add(tag));
    });
    return Array.from(tagsSet);
  }, [news]);

  return (
    <Card>
      <div style={{ fontSize: 11, fontWeight: 700, marginBottom: 8 }}>📰 SMART NEWS FILTER</div>
      <button onClick={onRefresh} disabled={loadNews} style={{ fontSize: 9, padding: '4px 10px', borderRadius: 6, border: '1px solid var(--border)', background: 'transparent', color: 'var(--muted)', cursor: loadNews ? 'default' : 'pointer' }}>
        {loadNews ? '⟳ đang tải...' : '🔄 Cập nhật'}
      </button>
      {allTags.length > 0 && (
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 10 }}>
          {allTags.map((t) => (
            <button key={t} onClick={() => toggle(t)} style={{ fontSize: 10, padding: '3px 10px', borderRadius: 999, border: '1px solid var(--border)', cursor: 'pointer', background: activeTags.has(t) ? '#378ADD33' : 'transparent', color: activeTags.has(t) ? '#378ADD' : 'var(--muted)' }}>{t}</button>
          ))}
        </div>
      )}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, maxHeight: 220, overflowY: 'auto' }}>
        {!filtered.length && <div style={{ fontSize: 10, color: 'var(--muted)' }}>{news?.length ? 'Không có tin phù hợp bộ lọc.' : 'Chưa có tin — bấm Cập nhật.'}</div>}
        {filtered.map((n, i) => (
          <div key={i} style={{ fontSize: 11, background: 'var(--card2)', borderRadius: 8, padding: '7px 10px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, marginBottom: 2 }}>
              <span style={{ flex: 1 }}>{n.title}</span>
              <span style={{ color: n.direction === 'bull' ? 'var(--green)' : n.direction === 'bear' ? 'var(--red)' : 'var(--amber)', flexShrink: 0 }}>{n.direction === 'bull' ? '🟢' : n.direction === 'bear' ? '🔴' : '🟡'}</span>
            </div>
            <div style={{ fontSize: 9, color: 'var(--muted)' }}>{n.source} · {n.age}</div>
          </div>
        ))}
      </div>
    </Card>
  );
}
export default function CommandCenterTab({ s, ti, mh, verdict, bias, sigLabel, sigCol, weights, stress, bsEvents, news, loadNews, fetchNews }) {
  const { drivers, summary, confidence } = useMarketVerdict({
    pk1Score: ti?.pk1Score, pk2Score: mh?.pk2Score, dxyChg: s?.dxy_chg,
    fearGreed: s?.fear_greed, blackSwanRisk: stress?.bsRisk, weights,
  });
  const sessionStats = useSessionStats();

  return (
    <div style={{ display: 'grid', gap: 10 }}>
      <ActionBanner verdict={verdict} bias={bias} sigLabel={sigLabel} sigCol={sigCol}
        setup={{ comex: s?.comex, sl: s?.sl, tp1: s?.tp1, tp2: s?.tp2 }} />
      
      <div style={{ fontSize: 9, color: 'var(--muted)' }}>Độ tin cậy phân rã: {confidence}</div>

      <Card>
        <div style={{ fontSize: 11, fontWeight: 700, marginBottom: 8 }}>📊 BIỂU ĐỒ GIÁ — TRADINGVIEW</div>
        <TradingViewWidget symbol="OANDA:XCUUSD" height={360} />
      </Card>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 10 }}>
        <DriverBreakdown drivers={drivers} summary={summary} />
        <BlackSwanTimeline bsEvents={bsEvents} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 10 }}>
        <SessionHeatmap sessionByWeekday={sessionStats.sessionByWeekday} />
        <DecisionClock s={s} />
      </div>

      <NewsFilter news={news} loadNews={loadNews} onRefresh={fetchNews} />
    </div>
  );
}