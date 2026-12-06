import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

// Fix default Leaflet marker icons in Vite builds
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

function RecenterMap({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.setView(center, zoom);
    }
  }, [center, zoom, map]);
  return null;
}

export default function TechnicianMap({
  technicians = [],
  selectedTech,
  onSelectTech,
  onBookTech,
  customCenter = null,
}) {
  const { t } = useLanguage();
  const defaultCenter = [6.9022, 79.8612]; // Colombo area center

  const validTechWithCoords = technicians.find(
    (tech) => tech.latitude && tech.longitude
  );

  const mapCenter = selectedTech
    ? [selectedTech.latitude, selectedTech.longitude]
    : customCenter
      ? customCenter
      : validTechWithCoords
        ? [validTechWithCoords.latitude, validTechWithCoords.longitude]
        : defaultCenter;

  const mapZoom = selectedTech ? 13 : customCenter || validTechWithCoords ? 11 : 10;

  return (
    <div className="map-container-frame">
      <MapContainer
        center={mapCenter}
        zoom={mapZoom}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <RecenterMap center={mapCenter} zoom={mapZoom} />

        {technicians.map((tech) => (
          <Marker
            key={tech.id}
            position={[tech.latitude, tech.longitude]}
            eventHandlers={{
              click: () => onSelectTech && onSelectTech(tech),
            }}
          >
            <Popup>
              <div style={{ minWidth: '180px', lineHeight: 1.45 }}>
                <strong>{tech.full_name}</strong>
                <div style={{ fontSize: '0.85rem', color: '#475569' }}>
                  {tech.specialty} • ★ {tech.rating}
                </div>
                <div style={{ fontSize: '0.82rem', marginTop: '4px' }}>
                  📍 {tech.district || tech.city}
                </div>
                <div style={{ fontWeight: 600, marginTop: '4px' }}>
                  Rs. {Number(tech.base_rate).toLocaleString()} {t('mapPerVisit')}
                </div>
                {onBookTech && (
                  <button
                    type="button"
                    onClick={() => onBookTech(tech)}
                    style={{
                      marginTop: '8px',
                      width: '100%',
                      padding: '6px 10px',
                      backgroundColor: 'var(--primary-blue, #2563eb)',
                      color: '#fff',
                      border: 'none',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      fontWeight: 600,
                    }}
                  >
                    {t('mapBookNow')}
                  </button>
                )}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}