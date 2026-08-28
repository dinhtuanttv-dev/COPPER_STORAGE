import React from 'react, {useState, useEffect} from 'react';
import { useTrapZone } from '../hooks/useTrapZone';

export default function TrapZoneWidget() {
  const { trapZones, loading } = useTrapZone();
  
  if (loading) {
    return (
      <div style={{ 
        padding: '20px', 
        textAlign: 'center', 
        color: 'var(--muted)'
      }}>
        Đang tải dữ liệu vùng bẫy...
      </div>
    );
  }
  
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
          <h4>Vùng bẫy (Trap Zone)</h4>
          {trapZones && trapZones.length > 0 ? (
            <div>
              {trapZones.map((zone, index) => (
                <div key={index} style={{ 
                  border: '1px solid var(--border)', 
                  borderRadius: '4px', 
                  padding: '10px', 
                  marginBottom: '8px'
                }}>
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    marginBottom: '4px'
                  }}>
                    <span>Vùng:</span>
                    <span style={{ fontWeight: '600' }}>{zone.zone}</span>
                  </div>
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    marginBottom: '4px'
                  }}>
                    <span>Giá:</span>
                    <span>{zone.price?.toFixed?.(2) || 'N/A'}</span>
                  </div>
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    marginBottom: '4px'
                  }}>
                    <span>Loại:</span>
                    <span style={{ 
                      color: zone.type === 'long' ? 'var(--green)' : 'var(--red)'
                    }}>
                      {zone.type === 'long' ? 'Long' : 'Short'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ 
              textAlign: 'center', 
              color: 'var(--muted)' 
            }}>
              Chưa có dữ liệu vùng bẫy
            </div>
          )}
        </div>
      </div>
    </div>
  );
}