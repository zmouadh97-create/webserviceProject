import { useMutation, useQuery } from '@apollo/client';
import { Car, Circle, Gauge, MapPin, Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  CREATE_VEHICLE_MUTATION,
  VEHICLES_QUERY
} from '../graphql/operations.js';
import { getSocket } from '../services/socket.js';

const statusLabel = (s) => s?.replace('_', ' ') || s;

export const Vehicles = () => {
  const { data, refetch } = useQuery(VEHICLES_QUERY);
  const [createVehicle] = useMutation(CREATE_VEHICLE_MUTATION);
  const [vehicles, setVehicles] = useState([]);
  const [form, setForm] = useState({
    plateNumber: '',
    model: '',
    driverName: '',
    status: 'ACTIVE'
  });

  useEffect(() => setVehicles(data?.vehicles || []), [data]);

  useEffect(() => {
    const socket = getSocket();
    socket.on('vehicle:position', ({ vehicle, position }) => {
      setVehicles((current) =>
        current.map((item) =>
          String(item.id) === String(vehicle.id)
            ? { ...item, latestPosition: position }
            : item
        )
      );
    });
    return () => socket.off('vehicle:position');
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await createVehicle({ variables: { input: form } });
      setForm({ plateNumber: '', model: '', driverName: '', status: 'ACTIVE' });
      refetch();
    } catch {
      // handled by Apollo
    }
  };

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1>Vehicle Fleet</h1>
          <p>
            Register and monitor vehicles with live GPS telemetry ·{' '}
            <span className="live-indicator">
              <span className="live-dot" />
              LIVE
            </span>
          </p>
        </div>
      </header>

      {/* Add Vehicle Form */}
      <form className="inline-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Plate Number</label>
          <input
            placeholder="e.g. TN-123-XYZ"
            value={form.plateNumber}
            onChange={(e) => setForm({ ...form, plateNumber: e.target.value })}
            required
          />
        </div>
        <div className="form-group">
          <label>Model</label>
          <input
            placeholder="e.g. Toyota Prius"
            value={form.model}
            onChange={(e) => setForm({ ...form, model: e.target.value })}
            required
          />
        </div>
        <div className="form-group">
          <label>Driver</label>
          <input
            placeholder="Driver name"
            value={form.driverName}
            onChange={(e) => setForm({ ...form, driverName: e.target.value })}
            required
          />
        </div>
        <div className="form-group">
          <label>Status</label>
          <select
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
          >
            <option value="ACTIVE">ACTIVE</option>
            <option value="INACTIVE">INACTIVE</option>
            <option value="MAINTENANCE">MAINTENANCE</option>
          </select>
        </div>
        <button className="btn btn-primary" type="submit">
          <Plus size={18} />
          Register
        </button>
      </form>

      {/* Table */}
      <section className="table-section">
        <h2>All Vehicles</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Plate Number</th>
                <th>Model</th>
                <th>Driver</th>
                <th>Status</th>
                <th>Speed</th>
                <th>Coordinates</th>
              </tr>
            </thead>
            <tbody>
              {vehicles.length === 0 && (
                <tr>
                  <td colSpan={6}>
                    <div className="empty-state">
                      <Car size={36} />
                      <p>No vehicles registered yet. Add one above.</p>
                    </div>
                  </td>
                </tr>
              )}
              {vehicles.map((vehicle) => (
                <tr key={vehicle.id}>
                  <td>
                    <strong>{vehicle.plateNumber}</strong>
                  </td>
                  <td>{vehicle.model}</td>
                  <td>{vehicle.driverName}</td>
                  <td>
                    <span className={`badge ${vehicle.status.toLowerCase()}`}>
                      <span className="badge-dot" />
                      {statusLabel(vehicle.status)}
                    </span>
                  </td>
                  <td className="mono">
                    {vehicle.latestPosition
                      ? `${vehicle.latestPosition.speed} km/h`
                      : '—'}
                  </td>
                  <td className="mono">
                    {vehicle.latestPosition
                      ? `${Number(vehicle.latestPosition.latitude).toFixed(5)}, ${Number(vehicle.latestPosition.longitude).toFixed(5)}`
                      : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};