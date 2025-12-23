const express = require("express");
const cors = require("cors");
const { query } = require("./src/config/database");

const app = express();
app.use(cors());
app.use(express.json());

// IMPORT YOUR AUTH ROUTES
const authRoutes = require("./src/routes/authRoutes");

// USE THE ROUTES
app.use("/api/auth", authRoutes);

// TEST DATABASE CONNECTION
app.get("/api/db-test", async (req, res) => {
  try {
    const result = await query("SELECT NOW()");
    res.json({
      success: true,
      message: "Connected to PostgreSQL",
      databaseTime: result.rows[0].now,
      databaseName: "supremetravels",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Database connection failed",
      details: error.message,
    });
  }
});

app.get("/", (req, res) => {
  res.json({
    message: "Backend is working!",
    timestamp: new Date().toISOString(),
  });
});

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
  console.log("📡 Available endpoints:");
  console.log("   GET  /                 - Backend status");
  console.log("   GET  /api/db-test      - Database test");
  console.log("   POST /api/auth/register - Register user");
  console.log("   POST /api/auth/login    - Login user");
});
