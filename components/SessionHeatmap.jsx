import React from 'react';

export default function SessionHeatmap({ sessionByWeekday, ...props }) {
  return (
    <div style={{ 
      border: '1px solid var(--border)', 
      borderRadius: '8px', 
      overflow: 'hidden',
      padding: '16px'
    }}>
      <div style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        gap: '12px'
      }}>
        <div>
          <h4>Bản đồ phiên</h4>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(7, 1fr)', 
            gap: '4px'
          }}>
            {['Th 2', 'Th 3', 'Th 4', 'Th 5', 'Th 6', 'Th 7', 'CN'].map((day, index) => (
              <div key={index} style={{ 
                background: 'var(--card2)', 
                borderRadius: '4px', 
                padding: '8px', 
                textAlign: 'center',
                fontSize: '0.9rem'
              }}>
                {day}
                {sessionByWeekday && sessionByWeekday[day] && (
                  <div style={{ 
                    marginTop: '4px', 
                    fontWeight: '600',
                    color: sessionByWeekday[day] > 0 ? 'var(--green)' : 'var(--red)'
                  }}>
                    {sessionByWeekday[day]}%
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}