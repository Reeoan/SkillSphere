require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const userRoutes = require("./routes/userRoutes");
const requestRoutes = require("./routes/requestRoutes");

const app = express(); // ✅ FIRST create app

// connect database
connectDB();

// middleware
app.use(express.json());
app.use(cors());

// routes
app.use("/api/users", userRoutes);
app.use("/api/requests", requestRoutes);

// ✅ ADD THIS LINE
app.use("/api/auth", require("./routes/authRoutes"));


// ✅ moved AFTER app init

app.get("/", (req, res) => {
  res.send("SkillSphere Backend Running 🚀");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});