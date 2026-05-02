import axios from "axios";

const BASE = "https://maps.googleapis.com/maps/api";
const KEY = () => process.env.GOOGLE_MAPS_API_KEY;

/**
 * Search for places using Text Search API.
 * Returns an array of place objects.
 */
export const searchPlaces = async (destination, interests = []) => {
  const queries = interests.length > 0 ? interests : ["tourist attractions"];
  const results = [];

  for (const interest of queries) {
    try {
      const { data } = await axios.get(`${BASE}/place/textsearch/json`, {
        params: {
          query: `${interest} in ${destination}`,
          key: KEY(),
        },
      });
      if (data.results) results.push(...data.results);
    } catch (err) {
      console.warn(`Places search failed for "${interest}":`, err.message);
    }
  }

  // Deduplicate by place_id
  const seen = new Set();
  return results.filter((p) => {
    if (seen.has(p.place_id)) return false;
    seen.add(p.place_id);
    return true;
  });
};

/**
 * Nearby search given lat/lng and radius (meters).
 */
export const getNearbyPlaces = async (lat, lng, radius = 5000, type = "") => {
  const params = {
    location: `${lat},${lng}`,
    radius,
    key: KEY(),
  };
  if (type) params.type = type;

  const { data } = await axios.get(`${BASE}/place/nearbysearch/json`, {
    params,
  });

  return (data.results || []).map((p) => ({
    name: p.name,
    category: p.types?.[0] || "attraction",
    rating: p.rating || null,
    distanceKm: haversine(lat, lng, p.geometry.location.lat, p.geometry.location.lng),
    lat: p.geometry.location.lat,
    lng: p.geometry.location.lng,
    address: p.vicinity,
    photoRef: p.photos?.[0]?.photo_reference || null,
    openNow: p.opening_hours?.open_now ?? null,
  }));
};

/**
 * Get a photo URL from a photo reference.
 */
export const getPhotoUrl = (photoReference, maxWidth = 400) =>
  `${BASE}/place/photo?maxwidth=${maxWidth}&photo_reference=${photoReference}&key=${KEY()}`;

// ── Haversine distance (km) ───────────────────────────────────────────────────
function haversine(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = deg2rad(lat2 - lat1);
  const dLon = deg2rad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) * Math.sin(dLon / 2) ** 2;
  return +(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))).toFixed(2);
}
function deg2rad(deg) {
  return deg * (Math.PI / 180);
}
