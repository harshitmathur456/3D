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

      <div className="mt-8 rounded-xl bg-white/10 p-8 text-white text-xl">

        🌍 Loading Map...

      </div>

    );

  }

  if (!position) {

    return (

      <div className="mt-8 rounded-xl bg-red-500/20 p-8 text-white">

        ❌ Location not found.

      </div>

    );

  }

  return (

    <div className="mt-8 h-[600px] w-[950px] overflow-hidden rounded-2xl shadow-2xl">

      <MapContainer

        center={[position.lat, position.lng]}

        zoom={13}

        scrollWheelZoom={true}

        className="h-full w-full"

      >

        <TileLayer

          attribution="&copy; OpenStreetMap"

          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"

        />

        <Marker

          position={[position.lat, position.lng]}

        >

          <Popup>

            {location}

          </Popup>

        </Marker>

      </MapContainer>

    </div>

  );

}