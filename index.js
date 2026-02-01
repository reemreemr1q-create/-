import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

// If you want to restrict CORS, set CORS_ORIGIN in Render/Netlify (e.g. https://your-site.netlify.app)
const corsOrigin = process.env.CORS_ORIGIN || "*";
app.use(cors({ origin: corsOrigin }));

app.use(express.json({ limit: "1mb" }));

// Health check endpoint (use it to test deployment)
app.get("/health", (req, res) => {
  res.json({ ok: true, service: "backend", time: new Date().toISOString() });
});

// Example API endpoint
app.get("/api/hello", (req, res) => {
  res.json({ message: "Hello from Render backend 👋" });
});

// 404
app.use((req, res) => {
  res.status(404).json({ error: "Not Found" });
});

// IMPORTANT: Render provides PORT automatically
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
