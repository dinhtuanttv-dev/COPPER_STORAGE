import { useState, useEffect } from 'react';

export function useTrapZone() {
  const [trapZones, setTrapZones] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching data
    setTimeout(() => {
      setTrapZones([
        { zone: '1A', price: 6.25, type: 'long' },
        { zone: '2B', price: 5.90, type: 'short' },
        { zone: '3C', price: 6.40, type: 'long' }
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  return { trapZones, loading };
}