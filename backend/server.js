const connectDB = require("./config/db")
const express = require("express");
const cors = require("cors");
require("dotenv").config();
const authRoutes = require("./routes/auth");
const challengeRoutes = require("./routes/challenge");
const workoutRoutes = require("./routes/workout");
const dashboardRoutes = require("./routes/dashboard");
const leaderboardRoutes = require("./routes/leaderboard");
const communityRoutes = require("./routes/community");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth",authRoutes);
app.use("/api/challenges",challengeRoutes);
app.use("/api/workouts",workoutRoutes);
app.use("/api/dashboard",dashboardRoutes);
app.use("/api/leaderboard",leaderboardRoutes);
app.use("/api/community",communityRoutes);

app.get("/", (req, res) => {
    res.send("Fitness challenge community backend running...");
});

connectDB();
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server Running on Port ${PORT}`);
});