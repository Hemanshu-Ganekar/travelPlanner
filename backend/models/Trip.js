import mongoose from "mongoose";

const placeSchema = new mongoose.Schema({
  name: String,
  description: String,
  time: String,
  duration: String,
  lat: Number,
  lng: Number,
  rating: Number,
  estimatedCost: Number,
  category: String,
  photoUrl: String,
});

const daySchema = new mongoose.Schema({
  day: Number,
  title: String,
  places: [placeSchema],
  dailyCost: Number,
});

const tripSchema = new mongoose.Schema(
  {
    tripId: { type: String, required: true, unique: true },
    userId: { type: String, default: null }, // null = anonymous
    destination: { type: String, required: true },
    summary: String,
    days: [daySchema],
    totalDays: Number,
    estimatedCost: Number,
    budget: Number,
    interests: [String],
    tripType: String,
    transportMode: String,
    mood: String,
    startLocation: String,
    endLocation: String,
    weatherSummary: String,
  },
  { timestamps: true }
);

export default mongoose.model("Trip", tripSchema);
