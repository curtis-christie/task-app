import express from "express";
import cors from "cors";

/* ============================================
  Express App Setup
============================================ */

const app = express();

/* ============================================
  Global Middleware
============================================ */

app.use(cors());
app.use(express.json());

/* ============================================
  Health Route
============================================ */

app.get("/api/health", (req, res) => {
  res.status(200).json({
    data: {
      status: "ok",
      message: "PERN Task App API is running",
    },
  });
});

export default app;
