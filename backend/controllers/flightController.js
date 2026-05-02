import axios from "axios";

let amadeusToken = null;
let tokenExpiry = 0;

/**
 * Fetch (and cache) an Amadeus OAuth2 bearer token.
 */
const getAmadeusToken = async () => {
  if (amadeusToken && Date.now() < tokenExpiry) return amadeusToken;

  const { data } = await axios.post(
    `${process.env.AMADEUS_BASE_URL}/v1/security/oauth2/token`,
    new URLSearchParams({
      grant_type: "client_credentials",
      client_id: process.env.AMADEUS_CLIENT_ID,
      client_secret: process.env.AMADEUS_CLIENT_SECRET,
    }),
    { headers: { "Content-Type": "application/x-www-form-urlencoded" } }
  );

  amadeusToken = data.access_token;
  tokenExpiry = Date.now() + data.expires_in * 1000 - 60_000; // 1 min buffer
  return amadeusToken;
};

/**
 * GET /api/flights?from=BOM&to=GOI&date=2026-05-15
 *
 * Accepts IATA city/airport codes or city names.
 * Returns structured flight offers.
 */
export const getFlights = async (req, res, next) => {
  try {
    const { from, to, date } = req.query;

    if (!from || !to || !date) {
      return res
        .status(400)
        .json({ error: "from, to, and date are required" });
    }

    const token = await getAmadeusToken();

    const { data } = await axios.get(
      `${process.env.AMADEUS_BASE_URL}/v2/shopping/flight-offers`,
      {
        headers: { Authorization: `Bearer ${token}` },
        params: {
          originLocationCode: from.toUpperCase(),
          destinationLocationCode: to.toUpperCase(),
          departureDate: date,
          adults: 1,
          max: 10,
          currencyCode: "INR",
        },
      }
    );

    const flights = (data.data || []).map((offer) => {
      const seg = offer.itineraries[0].segments[0];
      return {
        airline: seg.carrierCode,
        flightNumber: `${seg.carrierCode}${seg.number}`,
        departure: seg.departure.at.split("T")[1].slice(0, 5),
        arrival: seg.arrival.at.split("T")[1].slice(0, 5),
        duration: offer.itineraries[0].duration,
        price: Math.round(Number(offer.price.total)),
        currency: offer.price.currency,
        stops: offer.itineraries[0].segments.length - 1,
        bookingClass: offer.travelerPricings[0].fareOption,
      };
    });

    res.json({ flights });
  } catch (err) {
    // Graceful fallback when Amadeus creds aren't configured
    if (err.response?.status === 401 || !process.env.AMADEUS_CLIENT_ID) {
      return res.json({
        flights: [],
        message: "Flight search not configured. Add Amadeus API credentials to .env",
      });
    }
    next(err);
  }
};
