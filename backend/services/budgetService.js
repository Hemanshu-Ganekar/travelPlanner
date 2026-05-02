/**
 * Validate and distribute a trip budget across days.
 * Returns enriched trip data with budget warnings if needed.
 */
export const analyzeBudget = (tripData) => {
  const { days = [], budget, estimatedCost } = tripData;

  const totalEstimated = days.reduce((sum, d) => sum + (d.dailyCost || 0), 0);
  const overBudget = totalEstimated > budget;
  const variance = Math.abs(totalEstimated - budget);

  return {
    budget,
    estimatedCost: estimatedCost || totalEstimated,
    dailyBreakdown: days.map((d) => ({
      day: d.day,
      dailyCost: d.dailyCost || 0,
    })),
    overBudget,
    variance,
    message: overBudget
      ? `Estimated cost exceeds budget by ₹${variance.toLocaleString("en-IN")}`
      : `Within budget — you have ₹${variance.toLocaleString("en-IN")} to spare`,
  };
};

/**
 * Rough per-category cost estimates for Indian destinations (INR).
 * Used as a fallback when AI doesn't supply costs.
 */
export const COST_ESTIMATES = {
  beach: 0,
  cafe: 500,
  restaurant: 800,
  museum: 200,
  landmark: 100,
  nightlife: 1500,
  shopping: 1000,
  nature: 150,
  attraction: 300,
};
