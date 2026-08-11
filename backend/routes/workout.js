const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
    logWorkout,
    getWorkouts,
    deleteWorkout
} = require("../controllers/workoutController");

router.post("/", authMiddleware, logWorkout);

router.get("/", authMiddleware, getWorkouts);

router.delete("/:id", authMiddleware, deleteWorkout);

module.exports = router;