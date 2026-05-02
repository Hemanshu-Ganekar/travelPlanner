import { Router } from "express";
import { modifyTrip } from "../controllers/chatController.js";

const router = Router();
router.post("/modify", modifyTrip);

export default router;
