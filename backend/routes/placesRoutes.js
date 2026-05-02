import { Router } from "express";
import { getNearbyPlaces } from "../services/mapsService.js";

const router = Router();

// GET /api/places/nearby?lat=&lng=&radius=&type=
router.get("/nearby", async (req, res, next) => {
  try {
    const { lat, lng, radius = 5000, type = "" } = req.query;
    if (!lat || !lng) {
      return res.status(400).json({ error: "lat and lng are required" });
    }
    const places = await getNearbyPlaces(
      Number(lat),
      Number(lng),
      Number(radius),
      type
    );
    res.json({ places });
  } catch (err) {
    next(err);
  }
});

export default router;
