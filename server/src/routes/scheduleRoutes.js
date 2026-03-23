import express from "express";
import { generateSchedule } from "../controllers/scheduleController.js";
const router = express.Router();

router.post("/:tripId/generate", generateSchedule);

export default router;
