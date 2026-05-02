const DEFAULT_BASE = "http://localhost:5000";

const BASE =
  (import.meta.env.VITE_API_BASE as string) ||
  DEFAULT_BASE;

async function request(
  path: string,
  options: RequestInit = {}
) {
  const res = await fetch(`${BASE}${path}`, {
    credentials: "include",

    headers: {
      "Content-Type": "application/json",
    },

    ...options,
  });

  if (!res.ok) {
    const text = await res.text();

    throw new Error(text || res.statusText);
  }

  return res.json();
}

export const api = {

  // =========================================
  // TRIPS
  // =========================================

  generateTrip: async (data: any) => {
    return request(`/api/trips/generate`, {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  saveTrip: async (data: any) => {
    return request(`/api/trips/save`, {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  getUserTrips: async (userId: string) => {
    return request(
      `/api/trips/user/${encodeURIComponent(
        userId
      )}`
    );
  },

  getTripById: async (tripId: string) => {
    return request(
      `/api/trips/${encodeURIComponent(
        tripId
      )}`
    );
  },

  // =========================================
  // CHAT / AI MODIFICATION
  // =========================================

  modifyTrip: async (payload: {
    tripId: string;
    message: string;
  }) => {
    return request(`/api/chat/modify`, {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  // =========================================
  // WEATHER
  // =========================================

  getWeather: async (city: string) => {
    return request(
      `/api/weather?city=${encodeURIComponent(
        city
      )}`
    );
  },

  // =========================================
  // HOTELS
  // =========================================

  getHotels: async ({
    lat,
    lng,
    budget,
  }: {
    lat: number;
    lng: number;
    budget?: number;
  }) => {

    const query =
      `/api/hotels?lat=${lat}&lng=${lng}` +
      (budget ? `&budget=${budget}` : "");

    return request(query);
  },

  // =========================================
  // FLIGHTS
  // =========================================

  getFlights: async ({
    from,
    to,
    date,
  }: {
    from: string;
    to: string;
    date: string;
  }) => {

    return request(
      `/api/flights?from=${encodeURIComponent(
        from
      )}&to=${encodeURIComponent(
        to
      )}&date=${encodeURIComponent(date)}`
    );
  },

  // =========================================
  // NEARBY PLACES
  // =========================================

  getNearbyPlaces: async ({
    lat,
    lng,
    radius = 5000,
  }: {
    lat: number;
    lng: number;
    radius?: number;
  }) => {

    return request(
      `/api/places/nearby?lat=${lat}&lng=${lng}&radius=${radius}`
    );
  },
};