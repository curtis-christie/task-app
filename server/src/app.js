import express from "express";
import cors from "cors";
import pool from "./db/pool.js";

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

/* ============================================
| Temp DB test route
============================================ */

app.get("/api/db-test", async (req, res, next) => {
  try {
    const result = await pool.query("SELECT NOW() AS current_time");

    res.status(200).json({
      data: {
        currentTime: result.rows[0].current_time,
      },
    });
  } catch (error) {
    next(error);
  }
});

export default app;
