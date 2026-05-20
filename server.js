// src/server.js
import express   from "express";
import cors      from "cors";
import dotenv    from "dotenv";
import connectDB from "./config/database.js";

import authRoutes      from "./routes/auth.routes.js";
import dashboardRoutes from "./routes/dashboard.routes.js";
import propertyRoutes  from "./routes/property.routes.js";
import leadRoutes      from "./routes/lead.routes.js";
import pipelineRoutes  from "./routes/pipeline.routes.js";
import followupRoutes  from "./routes/followup.routes.js";

dotenv.config();
connectDB();

const app  = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({ origin: process.env.FRONTEND_URL || "http://localhost:5173", credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// Routes
app.use("/api/auth",       authRoutes);
app.use("/api/dashboard",  dashboardRoutes);
app.use("/api/properties", propertyRoutes);
app.use("/api/leads",      leadRoutes);
app.use("/api/pipeline",   pipelineRoutes);
app.use("/api/followups",  followupRoutes);

// Health check
app.get("/api/health", (_, res) => res.json({ success: true, message: "PropCRM API running!" }));

// 404
app.use((req, res) => res.status(404).json({ success: false, message: `Route ${req.originalUrl} not found.` }));

// Error handler
app.use((err, req, res, next) => {
  console.error("❌", err.message);
  res.status(500).json({ success: false, message: err.message });
});


app.listen(PORT, () => {
  console.log(`\n CRM API: http://localhost:${PORT}`);
  console.log(` Health:      http://localhost:${PORT}/api/health\n`);
});
