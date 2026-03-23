import express from "express";
import cors from "cors";
import helmet from "helmet";

const app = express();

// Security middleware
app.use(helmet());

// CORS configuration
app.use(cors());

// Body parsing middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true, limit: "20kb" }));


//routes


import tripRoutes from "./routes/tripRoutes.js";
app.use("/api/trips", tripRoutes);


import activityRoutes from "./routes/activityRoutes.js";
app.use("/api/activities", activityRoutes);


import scheduleRoutes from "./routes/scheduleRoutes.js";
app.use("/api/schedule", scheduleRoutes);


import shareRoutes from "./routes/shareRoutes.js";
app.use("/api/share", shareRoutes);

export { app };
