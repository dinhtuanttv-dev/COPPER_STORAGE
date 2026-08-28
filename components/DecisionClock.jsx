import React from 'react';

export default function DecisionClock({ s, ...props }) {
  return (
    <div style={{ 
      border: '1px solid var(--border)', 
      borderRadius: '8px', 
      overflow: 'hidden',
      padding: '16px'
    }}>
      <div style={{ 
        display: 'flex', 
        flexWrap: 'wrap', 
        gap: '12px', 
        justifyContent: 'space-between'
      }}>
        <div>
          <h4>Đình chỉ ra quyết định</h4>
          <div style={{ 
            display: 'flex', 
            gap: '8px', 
            alignItems: 'center', 
            marginTop: '4px'
          }}>
            <div>Chủ xu hướng:</div>
            <div style={{ 
              fontWeight: '600',
              color: s?.dxy_chg && s.dxy_chg > 0 ? 'var(--red)' : 'var(--green)'
            }}>
              {s?.dxy_chg && s.dxy_chg > 0 ? 'Tích cực' : 'Tiêu cực'}
            </div>
          </div>
        </div>
        <div>
          <h4>Khung giờ</h3>
          <div style={{ 
            display: 'flex', 
            gap: '8px', 
            alignItems: 'center', 
            marginTop: '4px'
          }}>
            <div>Giờ hiện tại:</div>
            <div style={{ fontWeight: '600' }}>14:30</div>
          </div>
        </div>
      </div>
    </div>
  );
}