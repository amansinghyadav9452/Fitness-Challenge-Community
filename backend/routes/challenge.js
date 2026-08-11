const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

const {
    getAllChallenges,
    getChallengeById,
    joinChallenge,
    updateProgress,
    getJoinedChallenges
} = require("../controllers/challengeController");

router.get("/", getAllChallenges);

router.get("/:id", getChallengeById);

router.post("/join", authMiddleware, joinChallenge);

router.put("/progress", authMiddleware, updateProgress);

router.get("/joined/list", authMiddleware, getJoinedChallenges);

module.exports = router;