import L from 'leaflet';
import { MapContainer, Marker, Popup, TileLayer, CircleMarker } from 'react-leaflet';

const vehicleIcon = L.divIcon({
  className: 'vehicle-marker',
  html: '<span></span>',
  iconSize: [18, 18],
  iconAnchor: [9, 9]
});

const incidentIcon = L.divIcon({
  className: 'incident-marker',
  html: '<span></span>',
  iconSize: [20, 20],
  iconAnchor: [10, 10]
});

const zoneCoordinates = {
  Downtown: [36.8065, 10.1815],
  'North Avenue': [36.835, 10.175],
  'Airport Road': [36.848, 10.224],
  'University District': [36.813, 10.148]
};

export const TrafficMap = ({ vehicles = [], incidents = [], zones = [] }) => {
  const center = [36.8065, 10.1815];

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <MapContainer center={center} zoom={12} className="map">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Traffic density circles */}
        {zones.map((zone) => {
          const coords = zoneCoordinates[zone.name] || center;
          const color =
            zone.level === 'HIGH' ? '#ef4444' : zone.level === 'MEDIUM' ? '#f59e0b' : '#10b981';
          return (
            <CircleMarker
              key={zone.id}
              center={coords}
              radius={18 + Math.min(zone.density, 20)}
              pathOptions={{ color, fillColor: color, fillOpacity: 0.15, weight: 2 }}
            >
              <Popup>
                <strong style={{ fontSize: '14px' }}>{zone.name}</strong>
                <br />
                <span style={{ fontWeight: 600, color }}>
                  {zone.level}
                </span>
                {' — '}
                {zone.density} vehicles
              </Popup>
            </CircleMarker>
          );
        })}

        {/* Vehicle markers */}
        {vehicles
          .filter((vehicle) => vehicle.latestPosition)
          .map((vehicle) => (
            <Marker
              key={vehicle.id}
              icon={vehicleIcon}
              position={[
                Number(vehicle.latestPosition.latitude),
                Number(vehicle.latestPosition.longitude)
              ]}
            >
              <Popup>
                <strong>{vehicle.plateNumber}</strong>
                <br />
                Driver: {vehicle.driverName}
                <br />
                Speed: {vehicle.latestPosition.speed} km/h
              </Popup>
            </Marker>
          ))}

        {/* Incident markers */}
        {incidents.map((incident, index) => {
          const base = zoneCoordinates[incident.zone] || center;
          return (
            <Marker
              key={incident.id}
              icon={incidentIcon}
              position={[base[0] + index * 0.002, base[1] + index * 0.002]}
            >
              <Popup>
                <strong style={{ color: '#ef4444' }}>{incident.type.replace(/_/g, ' ')}</strong>
                <br />
                {incident.description}
                <br />
                <small style={{ color: '#64748b' }}>{incident.zone}</small>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>

      {/* Map Legend */}
      <div className="map-legend">
        <div className="map-legend-item">
          <span className="map-legend-dot" style={{ color: '#3b82f6' }} />
          Vehicle
        </div>
        <div className="map-legend-item">
          <span className="map-legend-dot" style={{ color: '#ef4444' }} />
          Incident
        </div>
        <div className="map-legend-item">
          <span className="map-legend-dot" style={{ color: '#10b981' }} />
          Low Traffic
        </div>
        <div className="map-legend-item">
          <span className="map-legend-dot" style={{ color: '#f59e0b' }} />
          Medium
        </div>
        <div className="map-legend-item">
          <span className="map-legend-dot" style={{ color: '#ef4444' }} />
          High / Critical
        </div>
      </div>
    </div>
  );
};