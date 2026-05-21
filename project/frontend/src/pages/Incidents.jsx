import { useMutation, useQuery } from '@apollo/client';
import { AlertTriangle, Clock, MapPin, Plus, Siren, TrendingUp } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  CREATE_INCIDENT_MUTATION,
  INCIDENTS_QUERY,
  UPDATE_INCIDENT_STATUS_MUTATION
} from '../graphql/operations.js';
import { getSocket } from '../services/socket.js';

const typeColors = {
  ACCIDENT: '#ef4444',
  ROADWORK: '#f59e0b',
  CLOSED_ROAD: '#8b5cf6',
  TRAFFIC_JAM: '#3b82f6'
};

const typeLabels = {
  ACCIDENT: 'Accident',
  ROADWORK: 'Road Work',
  CLOSED_ROAD: 'Closed Road',
  TRAFFIC_JAM: 'Traffic Jam'
};

const statuses = ['REPORTED', 'IN_PROGRESS', 'RESOLVED'];

export const Incidents = () => {
  const { data, refetch } = useQuery(INCIDENTS_QUERY);
  const [createIncident] = useMutation(CREATE_INCIDENT_MUTATION);
  const [updateStatus] = useMutation(UPDATE_INCIDENT_STATUS_MUTATION);
  const [incidents, setIncidents] = useState([]);
  const [form, setForm] = useState({
    type: 'ACCIDENT',
    description: '',
    zone: 'Downtown'
  });

  useEffect(() => setIncidents(data?.incidents || []), [data]);

  useEffect(() => {
    const socket = getSocket();
    socket.on('incident:created', (incident) =>
      setIncidents((current) => [incident, ...current])
    );
    socket.on('incident:updated', (incident) =>
      setIncidents((current) =>
        current.map((item) =>
          String(item.id) === String(incident.id) ? incident : item
        )
      )
    );
    return () => {
      socket.off('incident:created');
      socket.off('incident:updated');
    };
  }, []);

  const submit = async (event) => {
    event.preventDefault();
    try {
      await createIncident({ variables: { input: form } });
      setForm({ ...form, description: '' });
      refetch();
    } catch {
      // Apollo handles
    }
  };

  const changeStatus = async (id, status) => {
    try {
      await updateStatus({ variables: { id, status } });
      refetch();
    } catch {
      // Apollo handles
    }
  };

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1>Incident Management</h1>
          <p>
            Report, track and resolve urban traffic disruptions ·{' '}
            <span className="live-indicator">
              <span className="live-dot" />
              LIVE
            </span>
          </p>
        </div>
      </header>

      {/* Report Form */}
      <form className="inline-form" onSubmit={submit}>
        <div className="form-group">
          <label>Type</label>
          <select
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
          >
            <option value="ACCIDENT">Accident</option>
            <option value="ROADWORK">Road Work</option>
            <option value="CLOSED_ROAD">Closed Road</option>
            <option value="TRAFFIC_JAM">Traffic Jam</option>
          </select>
        </div>
        <div className="form-group">
          <label>Zone</label>
          <input
            placeholder="e.g. Downtown"
            value={form.zone}
            onChange={(e) => setForm({ ...form, zone: e.target.value })}
            required
          />
        </div>
        <div className="form-group" style={{ gridColumn: 'span 2' }}>
          <label>Description</label>
          <input
            placeholder="Describe the incident…"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            required
          />
        </div>
        <button className="btn btn-danger" type="submit">
          <Siren size={18} />
          Report Incident
        </button>
      </form>

      {/* Incidents Table */}
      <section className="table-section">
        <h2>All Incidents</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Type</th>
                <th>Description</th>
                <th>Zone</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {incidents.length === 0 && (
                <tr>
                  <td colSpan={5}>
                    <div className="empty-state">
                      <Siren size={36} />
                      <p>No incidents reported. Use the form above.</p>
                    </div>
                  </td>
                </tr>
              )}
              {incidents.map((incident) => {
                const color = typeColors[incident.type] || '#94a3b8';
                return (
                  <tr key={incident.id}>
                    <td>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontWeight: 700 }}>
                        <span
                          style={{
                            width: 10, height: 10, borderRadius: '999px',
                            background: color, display: 'inline-block', flexShrink: 0
                          }}
                        />
                        {typeLabels[incident.type] || incident.type}
                      </span>
                    </td>
                    <td>{incident.description}</td>
                    <td>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        <MapPin size={14} style={{ color: '#94a3b8' }} />
                        {incident.zone}
                      </span>
                    </td>
                    <td>
                      <span className={`badge ${incident.status.toLowerCase()}`}>
                        <span className="badge-dot" />
                        {incident.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td>
                      <select
                        value={incident.status}
                        onChange={(e) => changeStatus(incident.id, e.target.value)}
                        style={{ minWidth: 150 }}
                      >
                        {statuses.map((s) => (
                          <option key={s} value={s}>
                            {s.replace('_', ' ')}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};