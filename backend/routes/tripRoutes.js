import { Router } from "express";
import {
  generateTrip,
  saveTrip,
  getUserTrips,
  getTripById,
} from "../controllers/tripController.js";

const router = Router();

router.post("/generate", generateTrip);
router.post("/save", saveTrip);
router.get("/user/:userId", getUserTrips);
router.get("/:tripId", getTripById);

export default router;
