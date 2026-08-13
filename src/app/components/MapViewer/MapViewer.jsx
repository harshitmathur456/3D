"use client";

import { useEffect, useState } from "react";
import "leaflet/dist/leaflet.css";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import { getCoordinates, WORLD_LOCATIONS, PARIS_DISTRICTS } from "../../services/locationService";
import Globe3DViewer from "./Globe3DViewer";

// Leaflet default marker icons fix
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

// Custom Red Marker Icon for Selected Paris District
const redPinIcon = new L.Icon({
  iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const bluePinIcon = new L.Icon({
  iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

// Component to smoothly fly Leaflet map to specified Lat, Lng & Zoom
function RecenterMap({ lat, lng, zoom }) {
  const map = useMap();
  useEffect(() => {
    if (lat && lng) {
      map.flyTo([lat, lng], zoom || 13, {
        duration: 1.5,
        easeLinearity: 0.25,
      });
    }
  }, [lat, lng, zoom, map]);
  return null;
}

export default function MapViewer({ location }) {
  const [selectedLoc, setSelectedLoc] = useState(null);
  const [selectedDistrict, setSelectedDistrict] = useState(null);
  const [zoomLevel, setZoomLevel] = useState(13); // Default city zoom level
  const [viewMode, setViewMode] = useState("2D"); // "2D" Leaflet | "3D" Globe
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadLocation() {
      setLoading(true);
      const locData = await getCoordinates(location || "Paris");
      setSelectedLoc(locData);
      
      // If Paris, default select Eiffel Tower / 7th Arrondissement as starting detailed district
      if (locData.name === "Paris") {
        setSelectedDistrict(PARIS_DISTRICTS[0]);
        setZoomLevel(14);
      } else {
        setSelectedDistrict(null);
        setZoomLevel(12);
      }
      
      setLoading(false);
    }
    loadLocation();
  }, [location]);

  if (loading) {
    return (
      <div className="mt-8 rounded-2xl bg-orange-50/80 p-8 text-center text-orange-900 border border-orange-200 text-lg font-bold font-mono">
        🌍 Loading World Map & Paris Districts...
      </div>
    );
  }

  const currentLoc = selectedLoc || WORLD_LOCATIONS[0];
  const isParis = currentLoc.name === "Paris";

  // Active coordinates & target info
  const activeLat = selectedDistrict ? selectedDistrict.lat : currentLoc.lat;
  const activeLng = selectedDistrict ? selectedDistrict.lng : currentLoc.lng;

  const handleSelectDistrict = (district) => {
    setSelectedDistrict(district);
    setZoomLevel(15); // Deep Zoom into District & Monument
    if (viewMode === "3D") {
      setViewMode("2D"); // Switch to 2D for high-resolution district zoom
    }
  };

  const handlePresetZoom = (level, targetLat = currentLoc.lat, targetLng = currentLoc.lng) => {
    setSelectedDistrict(null);
    setZoomLevel(level);
  };

  return (
    <div className="mt-6 flex flex-col gap-6 w-full max-w-5xl font-sans">
      {/* Top Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white/95 backdrop-blur-xl p-5 border border-orange-200 shadow-xl shadow-orange-500/5">
        <div className="flex items-center gap-3">
          <span className="text-base font-black text-slate-900 flex items-center gap-2">
            🗺 Paris & World Interactive Map
          </span>
          <span className="rounded-full bg-orange-100 px-3 py-0.5 text-xs font-mono font-bold text-orange-800 border border-orange-200">
            📍 {selectedDistrict ? selectedDistrict.name : `${currentLoc.name}, ${currentLoc.country}`}
          </span>
        </div>

        {/* View Mode Switcher */}
        <div className="flex items-center gap-1.5 rounded-xl bg-orange-50 p-1 border border-orange-200">
          <button
            onClick={() => setViewMode("2D")}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold font-mono transition-all ${
              viewMode === "2D"
                ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-md shadow-orange-500/20"
                : "text-slate-700 hover:bg-orange-100"
            }`}
          >
            🗺 2D Map & Districts View
          </button>
          <button
            onClick={() => setViewMode("3D")}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold font-mono transition-all ${
              viewMode === "3D"
                ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-md shadow-orange-500/20"
                : "text-slate-700 hover:bg-orange-100"
            }`}
          >
            🌍 3D Globe View
          </button>
        </div>
      </div>

      {/* Preset Zoom Levels Controller Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white p-4 border border-orange-200 shadow-md">
        <div className="flex items-center gap-2">
          <span className="text-xs font-extrabold uppercase tracking-wider text-orange-700 font-mono">
            🔍 Quick Map Zoom Controls:
          </span>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => handlePresetZoom(3, 20, 0)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold font-mono border transition ${
              zoomLevel <= 4
                ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                : "bg-white text-slate-700 border-orange-200 hover:bg-orange-50"
            }`}
          >
            🌐 World View (Zoom 3)
          </button>

          <button
            onClick={() => handlePresetZoom(6, 46.2276, 2.2137)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold font-mono border transition ${
              zoomLevel === 6
                ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                : "bg-white text-slate-700 border-orange-200 hover:bg-orange-50"
            }`}
          >
            🇫🇷 France View (Zoom 6)
          </button>

          <button
            onClick={() => {
              setSelectedLoc(WORLD_LOCATIONS[0]); // Paris
              setSelectedDistrict(null);
              setZoomLevel(12);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold font-mono border transition ${
              zoomLevel === 12
                ? "bg-orange-500 text-white border-orange-500 shadow-sm"
                : "bg-white text-slate-700 border-orange-200 hover:bg-orange-50"
            }`}
          >
            🏙 Paris City View (Zoom 12)
          </button>

          <button
            onClick={() => {
              setSelectedLoc(WORLD_LOCATIONS[0]);
              setSelectedDistrict(PARIS_DISTRICTS[0]);
              setZoomLevel(15);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold font-mono border transition ${
              zoomLevel >= 14
                ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white border-orange-500 shadow-md"
                : "bg-white text-slate-700 border-orange-200 hover:bg-orange-50"
            }`}
          >
            🔍 Paris District & Monuments (Zoom 15)
          </button>
        </div>
      </div>

      {/* Paris Arrondissements & Districts Quick Pill Bar */}
      {isParis && (
        <div className="flex flex-col gap-2 rounded-2xl bg-gradient-to-r from-orange-50 to-amber-50 p-4 border border-orange-200 shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider text-orange-800 font-mono flex items-center gap-1.5">
              🗼 Explore Paris Districts & Arrondissements:
            </span>
            <span className="text-xs font-semibold text-orange-700">
              Click to zoom accurately into district
            </span>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pt-1 pb-1 no-scrollbar">
            {PARIS_DISTRICTS.map((district, idx) => {
              const isSelected = selectedDistrict?.name === district.name;
              return (
                <button
                  key={idx}
                  onClick={() => handleSelectDistrict(district)}
                  className={`flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold font-mono transition-all whitespace-nowrap border ${
                    isSelected
                      ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white border-orange-500 shadow-md scale-105"
                      : "bg-white text-slate-800 border-orange-200 hover:bg-orange-100 hover:border-orange-300"
                  }`}
                >
                  <span>📍 {district.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Main Split View: Map/Globe (7 cols) + Deep Dive Info Drawer (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Map Canvas Box */}
        <div className="lg:col-span-7 w-full overflow-hidden rounded-2xl border border-orange-200 shadow-2xl relative">
          {viewMode === "3D" ? (
            <Globe3DViewer
              locations={WORLD_LOCATIONS}
              selectedLocation={currentLoc}
              onSelectLocation={(loc) => {
                setSelectedLoc(loc);
                setSelectedDistrict(null);
              }}
            />
          ) : (
            <div className="h-[580px] w-full bg-orange-50 relative">
              <MapContainer
                center={[activeLat, activeLng]}
                zoom={zoomLevel}
                scrollWheelZoom={true}
                className="h-full w-full z-0"
              >
                <RecenterMap lat={activeLat} lng={activeLng} zoom={zoomLevel} />

                <TileLayer
                  attribution="&copy; OpenStreetMap contributors"
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {/* Main City Marker */}
                <Marker position={[currentLoc.lat, currentLoc.lng]} icon={bluePinIcon}>
                  <Popup>
                    <div className="font-sans">
                      <h4 className="font-bold text-slate-900 text-sm">
                        🏙 {currentLoc.name}, {currentLoc.country}
                      </h4>
                      <p className="text-xs text-slate-600 mt-1">{currentLoc.landmarks}</p>
                    </div>
                  </Popup>
                </Marker>

                {/* Paris District & Monument Markers */}
                {isParis &&
                  PARIS_DISTRICTS.map((dist, index) => (
                    <Marker
                      key={index}
                      position={[dist.lat, dist.lng]}
                      icon={selectedDistrict?.name === dist.name ? redPinIcon : bluePinIcon}
                      eventHandlers={{
                        click: () => handleSelectDistrict(dist),
                      }}
                    >
                      <Popup>
                        <div className="font-sans max-w-xs">
                          <h4 className="font-bold text-slate-900 text-sm">
                            📍 {dist.name}
                          </h4>
                          <span className="text-[10px] font-mono text-orange-600 font-bold block mt-0.5">
                            {dist.category}
                          </span>
                          <p className="text-xs text-slate-600 mt-1">{dist.highlights}</p>
                        </div>
                      </Popup>
                    </Marker>
                  ))}
              </MapContainer>
            </div>
          )}
        </div>

        {/* Location & District Deep Dive Drawer */}
        <div className="lg:col-span-5 sticky top-24">
          <div className="rounded-2xl bg-gradient-to-br from-orange-500/10 via-amber-500/5 to-orange-500/10 p-6 border border-orange-200 shadow-2xl backdrop-blur-xl flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-orange-200/60 pb-3">
              <span className="text-xs font-black uppercase tracking-wider text-orange-700 font-mono flex items-center gap-1.5">
                🏛 Location & District Analysis
              </span>
              <span className="rounded-full bg-orange-200/70 px-2.5 py-0.5 text-xs font-mono font-bold text-orange-900">
                Zoom Level: {zoomLevel}x
              </span>
            </div>

            {selectedDistrict ? (
              /* Selected Paris District Detail View */
              <div className="flex flex-col gap-3">
                <div>
                  <span className="text-[11px] font-bold text-orange-600 font-mono uppercase tracking-wider">
                    📍 {selectedDistrict.category}
                  </span>
                  <h3 className="text-xl font-black text-slate-900 leading-tight mt-0.5">
                    {selectedDistrict.name}
                  </h3>
                  <p className="mt-2.5 text-xs text-slate-700 leading-relaxed font-normal bg-white/90 p-3.5 rounded-xl border border-orange-100 shadow-xs">
                    {selectedDistrict.description}
                  </p>
                </div>

                <div className="rounded-xl bg-white p-3.5 border border-orange-100 shadow-xs flex flex-col gap-1">
                  <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                    🌟 Key Monuments & Attractions
                  </span>
                  <p className="text-xs text-slate-600 leading-relaxed font-normal">
                    {selectedDistrict.highlights}
                  </p>
                </div>

                <div className="rounded-xl bg-white p-3 border border-orange-100 shadow-xs flex flex-col gap-0.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">
                    Accurate District Coordinates
                  </span>
                  <span className="text-xs font-mono font-extrabold text-slate-800">
                    {selectedDistrict.lat.toFixed(4)}° N, {selectedDistrict.lng.toFixed(4)}° E
                  </span>
                </div>
              </div>
            ) : (
              /* General Location Overview */
              <div className="flex flex-col gap-3">
                <div>
                  <span className="text-[11px] font-bold text-orange-600 font-mono uppercase tracking-wider">
                    📍 {currentLoc.country}
                  </span>
                  <h3 className="text-2xl font-black text-slate-900 leading-tight mt-0.5">
                    {currentLoc.name}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-700 leading-relaxed font-normal bg-white/90 p-3.5 rounded-xl border border-orange-100 shadow-xs">
                    {currentLoc.description}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl bg-white p-3 border border-orange-100 shadow-xs flex flex-col gap-0.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">
                      Coordinates
                    </span>
                    <span className="text-xs font-mono font-extrabold text-slate-800">
                      {currentLoc.lat.toFixed(4)}° N, {currentLoc.lng.toFixed(4)}° E
                    </span>
                  </div>

                  <div className="rounded-xl bg-white p-3 border border-orange-100 shadow-xs flex flex-col gap-0.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">
                      Capital
                    </span>
                    <span className="text-xs font-bold text-slate-800">
                      {currentLoc.capital || currentLoc.name}
                    </span>
                  </div>
                </div>

                <div className="rounded-xl bg-white p-3.5 border border-orange-100 shadow-xs flex flex-col gap-1">
                  <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                    🌟 Key Landmarks
                  </span>
                  <p className="text-xs text-slate-600 leading-relaxed font-normal">
                    {currentLoc.landmarks}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}