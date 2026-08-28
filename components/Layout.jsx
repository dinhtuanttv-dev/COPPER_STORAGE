import React from 'react';
import FundamentalsTab from './FundamentalsTab';
import TrendTab from './TrendTab';
import VerdictProElite from './VerdictProElite';
import CommandCenterTab from './CommandCenterTab';

export default function Layout({ tab, onTabChange, priceData, verdict, news, ...props }) {
  // We'll pass all additional props to the tabs, and let them use what they need
  const tabProps = { priceData, verdict, news, ...props };

  let tabContent = null;
  switch (tab) {
    case 0:
      tabContent = <CommandCenterTab {...tabProps} />;
      break;
    case 1:
      tabContent = <TrendTab {...tabProps} />;
      break;
    case 2:
      tabContent = <FundamentalsTab {...tabProps} />;
      break;
    case 3:
      tabContent = <VerdictProElite {...tabProps} />;
      break;
    case 4:
      tabContent = <div style={{ padding: '20px' }}><h3>Kế hoạch phiên</h3><p>Nội dung kế hoạch phiên sẽ được hiển thị ở đây.</p></div>;
      break;
    default:
      tabContent = <div>Invalid tab</div>;
  }

  return (
    <div style={{ height: '100vh', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '40px', 
        background: 'var(--card2)', 
        marginBottom: '10px'
      }}>
        {[ 
          { label: 'Tổng quan', index: 0 }, 
          { label: 'Xu hướng', index: 1 }, 
          { label: 'Nền tảng', index: 2 }, 
          { label: 'Verdict', index: 3 }, 
          { label: 'Kế hoạch phiên', index: 4 } 
        ].map((tabItem) => (
          <button 
            key={tabItem.index} 
            onClick={() => onTabChange(tabItem.index)}
            style={{
              padding: '8px 16px',
              margin: '0 4px',
              background: tab === tabItem.index ? 'var(--primary)' : 'transparent',
              color: tab === tabItem.index ? 'white' : 'var(--text)',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '0.9rem'
            }}
          >
            {tabItem.label}
          </button>
        ))}
      </div>
      <div style={{ flex: 1, overflow: 'auto', padding: '10px' }}>
        {tabContent}
      </div>
    </div>
  );
}