import express from "express";
import { getSharedTrip } from "../controllers/shareController.js";
const router = express.Router();

router.get("/:tripId", getSharedTrip);

export default router;
