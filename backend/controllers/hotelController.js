// import axios from "axios";

// /**
//  * GET /api/hotels?lat=&lng=&budget=
//  *
//  * Uses Google Places nearbysearch with type=lodging,
//  * then filters by estimated price tier from the budget param.
//  */
// export const getHotels = async (req, res, next) => {
//   try {
//     const { lat, lng, budget } = req.query;

//     if (!lat || !lng) {
//       return res.status(400).json({ error: "lat and lng are required" });
//     }

//     const { data } = await axios.get(
//       "https://maps.googleapis.com/maps/api/place/nearbysearch/json",
//       {
//         params: {
//           location: `${lat},${lng}`,
//           radius: 10000,
//           type: "lodging",
//           key: process.env.GOOGLE_MAPS_API_KEY,
//         },
//       }
//     );

// console.log(data);
//     const budgetNum = Number(budget) || Infinity;

//     const hotels = (data.results || [])
//       .map((h) => ({
//         name: h.name,
//         rating: h.rating || null,
//         address: h.vicinity,
//         lat: h.geometry.location.lat,
//         lng: h.geometry.location.lng,
//         priceLevel: h.price_level ?? null, // 0-4 (Google scale)
//         // Rough INR estimate: price_level * 1500
//         pricePerNight: h.price_level != null ? h.price_level * 1500 : null,
//         photoRef: h.photos?.[0]?.photo_reference || null,
//         openNow: h.opening_hours?.open_now ?? null,
//         placeId: h.place_id,
//       }))
//       .filter((h) => h.pricePerNight == null || h.pricePerNight <= budgetNum)
//       .sort((a, b) => (b.rating || 0) - (a.rating || 0));

//     res.json({ hotels });
//   } catch (err) {
//     next(err);
//   }
// };
import axios from "axios";

export const getHotels = async (req, res) => {
  try {

    const {
      lat,
      lng,
      radius = 5000,
    } = req.query;

    // ------------------------------------
    // VALIDATION
    // ------------------------------------

    if (!lat || !lng) {
      return res.status(400).json({
        success: false,
        error: "lat and lng are required",
      });
    }

    // ------------------------------------
    // NOMINATIM REQUEST
    // ------------------------------------

    const response = await axios.get(
      "https://nominatim.openstreetmap.org/search",
      {
        params: {
          q: "hotels",

          format: "json",

          limit: 20,

          bounded: 1,

          viewbox: `
            ${Number(lng) - 0.1},
            ${Number(lat) + 0.1},
            ${Number(lng) + 0.1},
            ${Number(lat) - 0.1}
          `,
        },

        headers: {
          "User-Agent":
            "TravelPlannerHackathon/1.0",
        },

        timeout: 20000,
      }
    );

    const data = response.data;

    // ------------------------------------
    // PROCESS RESULTS
    // ------------------------------------

    const hotels = (data || []).map(
      (hotel, index) => ({
        id: hotel.place_id || index,

        name:
          hotel.display_name?.split(",")[0] ||
          "Unnamed Hotel",

        address:
          hotel.display_name || null,

        lat: hotel.lat,

        lng: hotel.lon,

        type: hotel.type || "hotel",

        estimatedPrice:
          Math.floor(
            Math.random() * 4000
          ) + 1000,

        currency: "INR",
      })
    );

    // ------------------------------------
    // RESPONSE
    // ------------------------------------

    return res.status(200).json({
      success: true,

      total: hotels.length,

      hotels,
    });

  } catch (error) {

    console.error(
      "HOTEL API ERROR:",
      error.response?.data || error.message
    );

    return res.status(500).json({
      success: false,

      error:
        error.response?.data ||
        error.message,
    });
  }
};