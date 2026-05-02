import { Router } from "express";
import { getWeather, getForecast } from "../services/weatherService.js";

const router = Router();

// GET /api/weather?city=Goa
router.get("/", async (req, res, next) => {
  try {
    const { city } = req.query;
    if (!city) return res.status(400).json({ error: "city is required" });
    const weather = await getWeather(city);
    res.json(weather);
  } catch (err) {
    next(err);
  }
});

// GET /api/weather/forecast?city=Goa
router.get("/forecast", async (req, res, next) => {
  try {
    const { city } = req.query;
    if (!city) return res.status(400).json({ error: "city is required" });
    const forecast = await getForecast(city);
    res.json({ forecast });
  } catch (err) {
    next(err);
  }
});

export default router;
