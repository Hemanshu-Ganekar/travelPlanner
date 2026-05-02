import { v4 as uuidv4 } from "uuid";
import Trip from "../models/Trip.js";
import { generateItinerary } from "../services/aiService.js";
import { searchPlaces } from "../services/mapsService.js";
import { optimizeRoutes } from "../services/optimizationService.js";
import { analyzeBudget } from "../services/budgetService.js";
import { getWeather } from "../services/weatherService.js";

// ── POST /api/trips/generate ──────────────────────────────────────────────────
export const generateTrip = async (req, res, next) => {
  try {
    const {
      destination,
      days,
      budget,
      interests = [],
      tripType = "friends",
      transportMode = "auto",
      mood = "balanced",
      startLocation = destination,
      endLocation = destination,
    } = req.body;

    if (!destination || !days || !budget) {
      return res
        .status(400)
        .json({ error: "destination, days, and budget are required" });
    }

    // 1️⃣  Fetch real places from Google
    let places = [];
    try {
      places = await searchPlaces(destination, interests);
    } catch (err) {
      console.warn("Google Places unavailable, continuing without:", err.message);
    }

    // 2️⃣  Fetch current weather
    let weather = null;
    try {
      weather = await getWeather(destination);
    } catch (err) {
      console.warn("Weather unavailable, continuing without:", err.message);
    }

    // 3️⃣  Generate AI itinerary
    const aiData = await generateItinerary({
      destination,
      days,
      budget,
      interests,
      tripType,
      transportMode,
      mood,
      startLocation,
      endLocation,
      places,
      weather,
    });

    // 4️⃣  Optimize routes within each day
    const optimizedDays = optimizeRoutes(aiData.days, null, null);

    // 5️⃣  Budget analysis
    const budgetInfo = analyzeBudget({ ...aiData, days: optimizedDays, budget });

    // 6️⃣  Persist to DB
    const tripId = uuidv4();
    const trip = await Trip.create({
      tripId,
      destination,
      summary: aiData.summary,
      days: optimizedDays,
      totalDays: days,
      estimatedCost: budgetInfo.estimatedCost,
      budget,
      interests,
      tripType,
      transportMode,
      mood,
      startLocation,
      endLocation,
      weatherSummary: aiData.weatherSummary || "",
    });

    res.status(201).json({
      tripId: trip.tripId,
      summary: trip.summary,
      estimatedCost: trip.estimatedCost,
      budget: trip.budget,
      budgetAnalysis: budgetInfo,
      weatherSummary: trip.weatherSummary,
      days: trip.days,
      currentWeather: weather,
    });
  } catch (err) {
    next(err);
  }
};

// ── POST /api/trips/save ──────────────────────────────────────────────────────
export const saveTrip = async (req, res, next) => {
  try {
    const { userId, tripData } = req.body;
    if (!tripData) return res.status(400).json({ error: "tripData is required" });

    const tripId = tripData.tripId || uuidv4();

    const trip = await Trip.findOneAndUpdate(
      { tripId },
      { ...tripData, tripId, userId: userId || null },
      { upsert: true, new: true }
    );

    res.status(200).json({ message: "Trip saved", tripId: trip.tripId });
  } catch (err) {
    next(err);
  }
};

// ── GET /api/trips/user/:userId ───────────────────────────────────────────────
export const getUserTrips = async (req, res, next) => {
  try {
    const { userId } = req.params;
    const trips = await Trip.find({ userId })
      .select("tripId destination summary estimatedCost totalDays createdAt")
      .sort({ createdAt: -1 });

    res.json({ trips });
  } catch (err) {
    next(err);
  }
};

// ── GET /api/trips/:tripId ────────────────────────────────────────────────────
export const getTripById = async (req, res, next) => {
  try {
    const trip = await Trip.findOne({ tripId: req.params.tripId });
    if (!trip) return res.status(404).json({ error: "Trip not found" });
    res.json(trip);
  } catch (err) {
    next(err);
  }
};
