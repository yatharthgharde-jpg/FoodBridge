import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';

// Fix leaflet default icon asset URLs
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
});

const MapView = ({ items = [], center = [18.5204, 73.8567], zoom = 12, height = "400px" }) => {
  return (
    <div style={{ height }} className="w-full rounded-2xl overflow-hidden shadow-inner border border-slate-200">
      <MapContainer
        center={center}
        zoom={zoom}
        scrollWheelZoom={false}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {items.map((item, idx) => {
          if (!item.latitude || !item.longitude) return null;
          return (
            <Marker key={idx} position={[item.latitude, item.longitude]}>
              <Popup>
                <div className="p-1 max-w-xs">
                  <h4 className="font-bold text-slate-800 text-sm">{item.food_name || item.organization_name || item.name}</h4>
                  <p className="text-xs text-slate-600 mt-1">{item.pickup_location || item.address || item.service_area}</p>
                  {item.quantity && (
                    <span className="inline-block mt-2 px-2 py-0.5 text-xs font-semibold bg-emerald-100 text-emerald-800 rounded">
                      {item.quantity} {item.unit}
                    </span>
                  )}
                  {item.status && (
                    <span className="inline-block mt-2 ml-1 px-2 py-0.5 text-xs font-semibold bg-slate-100 text-slate-700 rounded">
                      {item.status}
                    </span>
                  )}
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
};

export default MapView;
