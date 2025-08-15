import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-routing-machine";
import "leaflet-routing-machine/dist/leaflet-routing-machine.css";

// Custom Leaflet marker icon fix
import iconUrl from "leaflet/dist/images/marker-icon.png";
import iconRetinaUrl from "leaflet/dist/images/marker-icon-2x.png";
import shadowUrl from "leaflet/dist/images/marker-shadow.png";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl,
  iconUrl,
  shadowUrl,
});

/**
 * useMapRouting Hook
 * @param {string|[lat, lng]} from - Starting location or coords
 * @param {string|[lat, lng]} to - Destination location or coords
 * @param {number} multiplier - Multiplier for distance (1 = normal, 2 = double, etc.)
 * @returns {Object} { mapRef, distance }
 */
export default function useMapRouting(from, to, multiplier = 1) {
  const mapRef = useRef(null);
  const distanceRef = useRef(0);

  useEffect(() => {
    if (!mapRef.current) {
      mapRef.current = L.map("map", {
        center: [20.5937, 78.9629], // India center
        zoom: 5,
      });

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
      }).addTo(mapRef.current);
    }

    if (from && to) {
      const routingControl = L.Routing.control({
        waypoints: [
          typeof from === "string" ? null : L.latLng(...from),
          typeof to === "string" ? null : L.latLng(...to),
        ],
        routeWhileDragging: true,
        geocoder: L.Control.Geocoder.nominatim(),
      })
        .on("routesfound", function (e) {
          let meters = e.routes[0].summary.totalDistance;
          distanceRef.current = (meters / 1000) * multiplier; // km × multiplier
        })
        .addTo(mapRef.current);

      return () => {
        mapRef.current.removeControl(routingControl);
      };
    }
  }, [from, to, multiplier]);

  return {
    mapRef,
    distance: distanceRef.current,
  };
}

