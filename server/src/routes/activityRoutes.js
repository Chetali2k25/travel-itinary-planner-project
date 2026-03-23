import express from "express";
import { listActivities, importActivities } from "../controllers/activityController.js";

const router = express.Router();

router.get("/", listActivities);
router.post("/import", importActivities); // accept array of activities

export default router;
