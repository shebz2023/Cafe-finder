import express from "express";
import cafeRoutes from "./routes/cafe.routes";
import { errorHandler } from "./middleware/errorHandler";

const app = express();

app.use(express.json());

// Routes
app.use("/api/cafes", cafeRoutes);

// Global error handler (should be after routes)
app.use(errorHandler);

export default app;
