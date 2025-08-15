/**
 * Converts meters to kilometers.
 * @param {number} meters - Distance in meters.
 * @returns {number} - Distance in kilometers (rounded to 2 decimals).
 */
export function metersToKilometers(meters) {
  return Number((meters / 1000).toFixed(2));
}

/**
 * Applies a multiplier to a distance.
 * @param {number} distanceKm - Distance in kilometers.
 * @param {number} multiplier - Multiplier (e.g., 1 = same, 2 = double, 3 = triple).
 * @returns {number} - Adjusted distance in kilometers.
 */
export function applyDistanceMultiplier(distanceKm, multiplier = 1) {
  return Number((distanceKm * multiplier).toFixed(2));
}

/**
 * Formats a distance in a readable way.
 * @param {number} km - Distance in kilometers.
 * @returns {string} - Example: "12.34 km"
 */
export function formatDistance(km) {
  return `${km.toFixed(2)} km`;
}

/**
 * Calculates great-circle distance between two points using the Haversine formula.
 * @param {[number, number]} coord1 - [lat, lng] of first point.
 * @param {[number, number]} coord2 - [lat, lng] of second point.
 * @returns {number} - Distance in kilometers.
 */
export function haversineDistance(coord1, coord2) {
  const R = 6371; // Earth radius in km
  const toRad = (deg) => (deg * Math.PI) / 180;

  const [lat1, lon1] = coord1;
  const [lat2, lon2] = coord2;

  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) ** 2;

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return Number((R * c).toFixed(2));
}
