"use client";

import { useEffect, useRef } from "react";
import { Map, NavigationControl } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

export default function Home() {
  const mapContainer = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!mapContainer.current) return;

    const map = new Map({
      container: mapContainer.current,
      style: {
        version: 8,
        sources: {
          osm: {
            type: "raster",
            tiles: ["https://tile.openstreetmap.org/{z}/{x}/{y}.png"],
            tileSize: 256,
            attribution: "© OpenStreetMap contributors",
          },
        },
        layers: [
          {
            id: "osm",
            type: "raster",
            source: "osm",
          },
        ],
      },
      center: [23.9, 54.7],
      zoom: 8,
    });

    map.addControl(new NavigationControl(), "top-right");

    return () => map.remove();
  }, []);

  return (
    <main style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1>🌲 Mano Miškas</h1>
      <p>Senelių miško gyvūnų stebėjimai</p>

      <div
        ref={mapContainer}
        style={{
          width: "100%",
          height: "500px",
          marginTop: "20px",
          borderRadius: "12px",
          overflow: "hidden",
        }}
      />
    </main>
  );
}