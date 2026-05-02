import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

/**
 * Build a structured itinerary prompt and call Gemini.
 * Returns a parsed JS object matching the Trip schema.
 */
export const generateItinerary = async ({
  destination,
  days,
  budget,
  interests,
  tripType,
  transportMode,
  mood,
  startLocation,
  endLocation,
  places = [],
  weather = null,
}) => { 
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

  const placesContext =
    places.length > 0
      ? `\nAvailable places from Google Places:\n${places
          .slice(0, 20)
          .map(
            (p) =>
              `- ${p.name} (${p.types?.[0] || "attraction"}, rating: ${p.rating || "N/A"}, lat: ${p.geometry?.location?.lat}, lng: ${p.geometry?.location?.lng})`
          )
          .join("\n")}`
      : "";

  const weatherContext = weather
    ? `\nCurrent weather: ${weather.condition}, ${weather.temperature}°C. Adjust outdoor activities accordingly.`
    : "";

  const prompt = `
You are an expert travel planner. Create a detailed ${days}-day itinerary for ${destination}.

Trip details:
- Budget: ₹${budget} total
- Interests: ${interests.join(", ")}
- Trip type: ${tripType}
- Transport mode: ${transportMode}
- Mood/pace: ${mood}
- Starting from: ${startLocation}
- Ending at: ${endLocation}
${placesContext}
${weatherContext}

Rules:
1. Distribute budget realistically across all days
2. Order places optimally to minimize travel (cluster nearby spots)
3. Include estimated time and cost for each place
4. Match the mood: ${mood === "relaxed" ? "fewer activities, more leisure" : mood === "packed" ? "maximize activities" : "balanced schedule"}
5. Prefer places from the provided list when relevant

Return ONLY a valid JSON object with this exact structure (no markdown, no explanation):
{
  "summary": "Brief trip summary",
  "estimatedCost": <number>,
  "weatherSummary": "Weather note if relevant",
  "days": [
    {
      "day": 1,
      "title": "Day theme",
      "dailyCost": <number>,
      "places": [
        {
          "name": "Place name",
          "description": "2-sentence description",
          "time": "HH:MM AM/PM",
          "duration": "X hours",
          "lat": <number>,
          "lng": <number>,
          "rating": <number>,
          "estimatedCost": <number>,
          "category": "beach|cafe|restaurant|museum|landmark|nightlife|shopping|nature"
        }
      ]
    }
  ]
}
`;

  const result = await model.generateContent(prompt);
  const text = result.response.text().trim();

  // Strip markdown fences if Gemini wraps the JSON
  const jsonText = text.replace(/^```(?:json)?\n?/, "").replace(/\n?```$/, "");
  return JSON.parse(jsonText);
};

/**
 * Modify an existing itinerary based on a chat message.
 */
export const modifyItinerary = async ({ existingTrip, message }) => {
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

  const prompt = `
You are a travel assistant. The user wants to modify their trip to ${existingTrip.destination}.

Current itinerary summary: ${existingTrip.summary}
Current estimated cost: ₹${existingTrip.estimatedCost}
Budget: ₹${existingTrip.budget}

User request: "${message}"

Modify the itinerary accordingly. Return ONLY a valid JSON object:
{
  "updatedSummary": "New summary",
  "estimatedCost": <number>,
  "updatedDays": [ /* same structure as before */ ]
}

Current days data:
${JSON.stringify(existingTrip.days, null, 2)}
`;

  const result = await model.generateContent(prompt);
  const text = result.response.text().trim();
  const jsonText = text.replace(/^```(?:json)?\n?/, "").replace(/\n?```$/, "");
  return JSON.parse(jsonText);
};
