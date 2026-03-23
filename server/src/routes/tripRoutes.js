import express from "express";
import { createTrip, getTrips, getTripById , deleteTrip} from "../controllers/tripController.js";

const router = express.Router();

router.post("/", createTrip);
router.get("/", getTrips);
router.delete("/:id", deleteTrip);
router.get("/:id", getTripById);

export default router;
