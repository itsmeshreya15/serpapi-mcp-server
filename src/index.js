import express from "express";
import dotenv from "dotenv";
import { GoogleSearch } from "./serpapi-tools.js";
import { checkAuth } from "./middleware/auth.js";

dotenv.config();

const app = express();
app.use(express.json());

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "ok", uptime: process.uptime() });
});

// Search endpoint
app.post("/search", checkAuth, async (req, res) => {
  const { engine, query, location, limit } = req.body;

  if (!engine || !query) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  if (engine !== "google") {
    return res.status(400).json({ error: "Unsupported search engine" });
  }

  const result = await GoogleSearch({ query, location, limit });

  res.json({
    status: "completed",
    data: result
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});