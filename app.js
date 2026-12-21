
import express from "express";

import itemRoutes from "./src/routes/itemRoutes.js";

import { requestLogger } from "./src/middleware/requestLogger.js";
import { errorHandler } from "./src/middleware/errorHandler.js";

const app = express();

// Middleware
app.use(requestLogger);
app.use(express.json());

// Health check
app.get("/health", (req, res) => {
    res.status(200).json({
        message: "Campus Lost & Found API is running"
    });
});

// API routes
app.use("/api/items", itemRoutes);

// 404 fallback
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

// Central error handler (must come last)
app.use(errorHandler);

export default app;
