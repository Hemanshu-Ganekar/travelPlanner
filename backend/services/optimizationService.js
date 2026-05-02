/**
 * Reorder places within each day using a greedy nearest-neighbor algorithm
 * to minimize total travel distance.
 */
export const optimizeRoutes = (days, startLat, startLng) => {
  return days.map((day) => {
    const places = [...day.places];
    if (places.length <= 1) return day;

    const ordered = [];
    let curLat = startLat || places[0].lat;
    let curLng = startLng || places[0].lng;
    const remaining = new Set(places.map((_, i) => i));

    while (remaining.size > 0) {
      let nearest = null;
      let nearestDist = Infinity;

      for (const idx of remaining) {
        const p = places[idx];
        if (!p.lat || !p.lng) continue;
        const d = haversine(curLat, curLng, p.lat, p.lng);
        if (d < nearestDist) {
          nearestDist = d;
          nearest = idx;
        }
      }

      if (nearest === null) {
        // Push remaining ungeocoded places to end
        for (const idx of remaining) ordered.push(places[idx]);
        break;
      }

      ordered.push(places[nearest]);
      curLat = places[nearest].lat;
      curLng = places[nearest].lng;
      remaining.delete(nearest);
    }

    return { ...day, places: ordered };
  });
};

function haversine(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = deg2rad(lat2 - lat1);
  const dLon = deg2rad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function deg2rad(deg) {
  return deg * (Math.PI / 180);
}
