"use client";

import { useEffect, useState } from "react";

import "leaflet/dist/leaflet.css";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
} from "react-leaflet";

import L from "leaflet";

import { getCoordinates } from "../../services/locationService";

// Leaflet marker fix
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

export default function MapViewer({ location }) {

  const [position, setPosition] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    async function loadLocation() {

      if (!location) return;

      setLoading(true);

      const coordinates = await getCoordinates(location);

      setPosition(coordinates);

      setLoading(false);

    }

    loadLocation();

  }, [location]);

  if (loading) {
    return (
      <div className="mt-8 rounded-2xl bg-orange-50/80 p-8 text-center text-orange-900 border border-orange-200 text-lg font-bold font-mono">
        🌍 Loading Interactive World Map for "{location}"...
      </div>
    );
  }

  if (!position) {
    return (
      <div className="mt-8 rounded-2xl bg-red-50 p-8 text-center text-red-700 border border-red-200 text-lg font-semibold">
        ❌ Location coordinates not found for "{location}".
      </div>
    );
  }

  return (
    <div className="mt-8 flex flex-col gap-3 w-full max-w-5xl">
      {/* Header Info Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white px-4 py-3 border border-orange-200 shadow-md">
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold text-slate-800">🗺 Interactive World Map</span>
          <span className="rounded-full bg-orange-100 px-3 py-0.5 text-xs font-mono font-bold text-orange-800 border border-orange-200">
            {location}
          </span>
        </div>
        <span className="text-xs text-slate-500 font-semibold">💡 Scroll to zoom • Drag to pan</span>
      </div>

      {/* Map Canvas Container */}
      <div className="h-[600px] w-full overflow-hidden rounded-2xl border border-orange-200 shadow-xl relative bg-orange-50">
        <MapContainer
          center={[position.lat, position.lng]}
          zoom={13}
          scrollWheelZoom={true}
          className="h-full w-full z-0"
        >
          <TileLayer
            attribution="&copy; OpenStreetMap contributors"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <Marker position={[position.lat, position.lng]}>
            <Popup>
              <div className="font-bold text-slate-900 text-sm">
                📍 {location}
              </div>
            </Popup>
          </Marker>
        </MapContainer>
      </div>
    </div>
  );
}