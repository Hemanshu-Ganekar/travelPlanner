import Trip from "../models/Trip.js";
import { modifyItinerary } from "../services/aiService.js";
import { optimizeRoutes } from "../services/optimizationService.js";
import { analyzeBudget } from "../services/budgetService.js";

// ── POST /api/chat/modify ─────────────────────────────────────────────────────
export const modifyTrip = async (req, res, next) => {
  try {
    const { tripId, message } = req.body;

    if (!tripId || !message) {
      return res.status(400).json({ error: "tripId and message are required" });
    }

    const trip = await Trip.findOne({ tripId });
    if (!trip) return res.status(404).json({ error: "Trip not found" });

    // Call AI to modify the itinerary
    const modified = await modifyItinerary({ existingTrip: trip, message });

    // Re-optimize and analyze
    const optimizedDays = optimizeRoutes(modified.updatedDays, null, null);
    const budgetInfo = analyzeBudget({
      days: optimizedDays,
      budget: trip.budget,
      estimatedCost: modified.estimatedCost,
    });

    // Persist changes
    trip.summary = modified.updatedSummary;
    trip.days = optimizedDays;
    trip.estimatedCost = modified.estimatedCost;
    await trip.save();

    res.json({
      tripId: trip.tripId,
      updatedSummary: modified.updatedSummary,
      estimatedCost: modified.estimatedCost,
      budgetAnalysis: budgetInfo,
      updatedDays: optimizedDays,
    });
  } catch (err) {
    next(err);
  }
};
