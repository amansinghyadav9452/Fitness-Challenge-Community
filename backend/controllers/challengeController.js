const Challenge = require("../models/Challenge");

const getAllChallenges = async (req, res) => {

    try {

        const challenges = await Challenge.find();

        res.status(200).json({
            success: true,
            challenges
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

const getChallengeById = async (req, res) => {

    try {

        const challenge = await Challenge.findById(req.params.id);

        if (!challenge) {

            return res.status(404).json({
                success: false,
                message: "Challenge not found"
            });

        }

        res.status(200).json({
            success: true,
            challenge
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

const joinChallenge = async (req, res) => {

    try {

        const { challengeId } = req.body;

        const challenge = await Challenge.findById(challengeId);

        if (!challenge) {

            return res.status(404).json({
                success: false,
                message: "Challenge not found"
            });

        }

        if (!challenge.participants.includes(req.user.id)) {

            challenge.participants.push(req.user.id);

            await challenge.save();

        }

        res.status(200).json({
            success: true,
            message: "Challenge Joined Successfully"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

const updateProgress = async (req, res) => {

    res.status(200).json({
        success: true,
        message: "Progress update coming soon."
    });

};

const getJoinedChallenges = async (req, res) => {

    try {

        const joinedChallenges = await Challenge.find({
            participants: req.user.id
        });

        res.status(200).json({
            success: true,
            joinedChallenges
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

module.exports = {
    getAllChallenges,
    getChallengeById,
    joinChallenge,
    updateProgress,
    getJoinedChallenges
};