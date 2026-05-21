import { useQuery } from '@apollo/client';
import { AlertTriangle, BellRing, Car, Gauge, MapPin, Radio } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Stat } from '../components/Stat.jsx';
import { TrafficMap } from '../components/TrafficMap.jsx';
import {
  INCIDENTS_QUERY,
  NOTIFICATIONS_QUERY,
  TRAFFIC_ZONES_QUERY,
  VEHICLES_QUERY
} from '../graphql/operations.js';
import { getSocket } from '../services/socket.js';

export const Dashboard = () => {
  const { data: vehicleData } = useQuery(VEHICLES_QUERY);
  const { data: trafficData } = useQuery(TRAFFIC_ZONES_QUERY);
  const { data: incidentData } = useQuery(INCIDENTS_QUERY);
  const { data: notificationData } = useQuery(NOTIFICATIONS_QUERY);

  const [vehicles, setVehicles] = useState([]);
  const [zones, setZones] = useState([]);
  const [incidents, setIncidents] = useState([]);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => setVehicles(vehicleData?.vehicles || []), [vehicleData]);
  useEffect(() => setZones(trafficData?.trafficZones || []), [trafficData]);
  useEffect(() => setIncidents(incidentData?.incidents || []), [incidentData]);
  useEffect(() => setNotifications(notificationData?.notifications || []), [notificationData]);

  useEffect(() => {
    const socket = getSocket();
    socket.on('vehicle:position', ({ vehicle, position }) => {
      setVehicles((current) =>
        current.map((item) =>
          String(item.id) === String(vehicle.id) ? { ...item, latestPosition: position } : item
        )
      );
    });
    socket.on('traffic:update', setZones);
    socket.on('incident:created', (incident) =>
      setIncidents((current) => [incident, ...current])
    );
    socket.on('notification:created', (notification) =>
      setNotifications((current) => [notification, ...current])
    );

    return () => {
      socket.off('vehicle:position');
      socket.off('traffic:update');
      socket.off('incident:created');
      socket.off('notification:created');
    };
  }, []);

  const highTrafficCount = useMemo(
    () => zones.filter((zone) => zone.level === 'HIGH').length,
    [zones]
  );

  const openIncidents = useMemo(
    () => incidents.filter((item) => item.status !== 'RESOLVED').length,
    [incidents]
  );

  const activeVehicles = useMemo(
    () => vehicles.filter((v) => v.status === 'ACTIVE' && v.latestPosition).length,
    [vehicles]
  );

  const unreadNotifications = useMemo(
    () => notifications.filter((n) => !n.isRead).length,
    [notifications]
  );

  return (
    <div className="page">
      {/* Header */}
      <header className="page-header">
        <div>
          <h1>Operations Dashboard</h1>
          <p>
            Live vehicle tracking, traffic density and incident response ·{' '}
            <span className="live-indicator">
              <span className="live-dot" />
              LIVE
            </span>
          </p>
        </div>
      </header>

      {/* Stats */}
      <div className="stats-grid">
        <Stat
          label="Active Vehicles"
          value={activeVehicles}
          tone="blue"
          trend="up"
          trendValue={`${vehicles.length} total registered`}
        />
        <Stat
          label="Traffic Zones"
          value={zones.length}
          tone="green"
          trend={highTrafficCount > 0 ? 'down' : 'up'}
          trendValue={`${highTrafficCount} critical`}
        />
        <Stat
          label="Open Incidents"
          value={openIncidents}
          tone="amber"
          trend={openIncidents > 3 ? 'up' : 'down'}
          trendValue={`${incidents.length} total`}
        />
        <Stat
          label="Alerts"
          value={unreadNotifications}
          tone="red"
          trend="up"
          trendValue="unread"
        />
      </div>

      {/* Map */}
      <section className="map-band">
        <TrafficMap vehicles={vehicles} zones={zones} incidents={incidents} />
      </section>

      {/* Bottom grid: Recent notifications + Traffic breakdown */}
      <div className="chart-section">
        <div className="chart-card">
          <h3>Recent Notifications</h3>
          <div className="notification-list compact">
            {notifications.length === 0 && (
              <div className="empty-state">
                <BellRing size={32} />
                <p>No notifications yet</p>
              </div>
            )}
            {notifications.slice(0, 5).map((notification) => (
              <article
                key={notification.id}
                className={`notification-item ${notification.type.toLowerCase()} ${notification.isRead ? 'read' : ''}`}
              >
                <div>
                  <strong>{notification.title}</strong>
                  <span>{notification.message}</span>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="chart-card">
          <h3>Traffic Density</h3>
          <div className="density-bar">
            {zones.length === 0 && (
              <div className="empty-state">
                <Gauge size={32} />
                <p>No zone data</p>
              </div>
            )}
            {zones.map((zone) => {
              const pct = Math.min((zone.density / 25) * 100, 100);
              return (
                <div key={zone.id} className="density-bar-item">
                  <div className="density-bar-header">
                    <span>{zone.name}</span>
                    <span>{zone.level}</span>
                  </div>
                  <div className="density-bar-track">
                    <div
                      className={`density-bar-fill ${zone.level.toLowerCase()}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};