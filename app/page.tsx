"use client";

import { useEffect, useRef } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

export default function Home() {
  const mapContainer = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!mapContainer.current) return;

    const map = new maplibregl.Map({
      container: mapContainer.current,
      style: "https://demotiles.maplibre.org/style.json",
      center: [23.9, 54.7],
      zoom: 8,
    });

    map.addControl(new maplibregl.NavigationControl(), "top-right");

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