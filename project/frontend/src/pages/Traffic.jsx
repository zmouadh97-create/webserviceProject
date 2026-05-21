import { useMutation, useQuery } from '@apollo/client';
import { Activity, Gauge, MapPin, RefreshCw } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  ANALYZE_TRAFFIC_MUTATION,
  TRAFFIC_ZONES_QUERY
} from '../graphql/operations.js';
import { getSocket } from '../services/socket.js';

const levelMeta = {
  LOW: { color: '#10b981', bg: 'rgba(16,185,129,0.08)' },
  MEDIUM: { color: '#f59e0b', bg: 'rgba(245,158,11,0.08)' },
  HIGH: { color: '#ef4444', bg: 'rgba(239,68,68,0.08)' }
};

export const Traffic = () => {
  const { data, refetch } = useQuery(TRAFFIC_ZONES_QUERY);
  const [analyzeTraffic, { loading }] = useMutation(ANALYZE_TRAFFIC_MUTATION);
  const [zones, setZones] = useState([]);

  useEffect(() => setZones(data?.trafficZones || []), [data]);

  useEffect(() => {
    const socket = getSocket();
    socket.on('traffic:update', setZones);
    return () => socket.off('traffic:update');
  }, []);

  const analyze = async () => {
    try {
      const response = await analyzeTraffic();
      setZones(response.data.analyzeTraffic);
      refetch();
    } catch {
      // apollo handles
    }
  };

  const maxDensity = Math.max(...zones.map((z) => z.density), 1);

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1>Traffic Analysis</h1>
          <p>
            Automatic density classification and congestion detection ·{' '}
            <span className="live-indicator">
              <span className="live-dot" />
              LIVE
            </span>
          </p>
        </div>
        <button className="btn btn-accent" type="button" onClick={analyze} disabled={loading}>
          <RefreshCw size={18} style={loading ? { animation: 'spin 1s linear infinite' } : undefined} />
          {loading ? 'Analyzing…' : 'Analyze Now'}
        </button>
      </header>

      <div className="zone-grid">
        {zones.length === 0 && (
          <div className="card" style={{ gridColumn: '1 / -1', padding: '48px' }}>
            <div className="empty-state">
              <Gauge size={48} />
              <p>No traffic zones available. Click "Analyze Now" to run analysis.</p>
            </div>
          </div>
        )}
        {zones.map((zone) => {
          const meta = levelMeta[zone.level] || levelMeta.LOW;
          const barPct = Math.min((zone.density / maxDensity) * 100, 100);
          return (
            <article key={zone.id} className={`zone-tile ${zone.level.toLowerCase()}`}>
              <div className="zone-tile-header">
                <span className="zone-tile-name">
                  <MapPin size={16} style={{ marginRight: 4, verticalAlign: 'middle' }} />{' '}
                  {zone.name}
                </span>
                <span className={`badge ${zone.level.toLowerCase()}`}>
                  <span className="badge-dot" />
                  {zone.level}
                </span>
              </div>
              <div className="zone-tile-meta">
                <span>
                  <Activity size={14} style={{ marginRight: 4, verticalAlign: 'middle' }} />
                  {zone.density} vehicles
                </span>
              </div>
              <div className="zone-tile-bar">
                <div
                  className={`zone-tile-bar-fill ${zone.level.toLowerCase()}`}
                  style={{ width: `${barPct}%` }}
                />
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};