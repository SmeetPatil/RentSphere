import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';

// Fix for default markers in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom red marker icon
const redIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const MapComponent = ({ 
  latitude, 
  longitude, 
  title = "Rental Location", 
  height = "200px",
  showControls = false,
  className = ""
}) => {
  const lat = parseFloat(latitude);
  const lng = parseFloat(longitude);

  // Check if coordinates are valid
  if (!latitude || !longitude || isNaN(lat) || isNaN(lng)) {
    return (
      <div 
        className={`map-container error ${className}`}
        style={{ 
          height, 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          background: 'var(--color-pink)',
          border: '4px solid #000',
          boxShadow: '4px 4px 0 #000',
          color: '#000',
          fontWeight: '700',
          fontFamily: 'var(--font-mono)'
        }}
      >
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '24px', marginBottom: '8px' }}>📍</div>
          <div style={{ fontSize: '14px', textTransform: 'uppercase' }}>Location unavailable</div>
        </div>
      </div>
    );
  }

  const position = [lat, lng];

  return (
    <div className={`map-container ${className}`} style={{ position: 'relative', marginBottom: '1rem' }}>
      <div 
        style={{ 
          height, 
          width: '100%',
          border: '4px solid #000',
          boxShadow: '6px 6px 0 #000',
          overflow: 'hidden',
          position: 'relative'
        }}
      >
        <MapContainer
          center={position}
          zoom={15}
          style={{ height: '100%', width: '100%' }}
          zoomControl={showControls}
          scrollWheelZoom={showControls}
          dragging={showControls}
          touchZoom={showControls}
          doubleClickZoom={showControls}
          boxZoom={showControls}
          keyboard={showControls}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker position={position} icon={redIcon}>
            <Popup>
              <div style={{ textAlign: 'center', fontFamily: 'var(--font-mono)' }}>
                <strong>{title}</strong><br />
                <small>{lat.toFixed(4)}, {lng.toFixed(4)}</small>
              </div>
            </Popup>
          </Marker>
        </MapContainer>
      </div>
      
      {showControls && (
        <div style={{
          position: 'absolute',
          top: '12px',
          right: '12px',
          background: 'var(--color-yellow)',
          padding: '8px 12px',
          border: '4px solid #000',
          boxShadow: '2px 2px 0 #000',
          fontSize: '12px',
          color: '#000',
          fontWeight: '700',
          fontFamily: 'var(--font-mono)',
          zIndex: 1000
        }}>
          📍 {title}
        </div>
      )}
    </div>
  );
};

export default MapComponent;