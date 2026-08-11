const User = require("../models/User");
const Workout = require("../models/Workout");
const Challenge = require("../models/Challenge");

const getDashboard = async (req, res) => {

    try {

        const user = await User.findById(req.user.id).select("-password");

const workouts = await Workout.find({
    user: req.user.id
}).sort({ createdAt: -1 });


        const currentStreak = workouts.length;
        const totalPoints = user.points || 0;

        const challenges = await Challenge.find({
            participants: req.user.id
        });

        const totalCalories = workouts.reduce((sum, workout) => {

            return sum + workout.calories;

        },0);

        const totalSteps = workouts.reduce((sum, workout) => {

            return sum + workout.steps;

        },0);

        res.status(200).json({

            success:true,

dashboard:{

    user,

    totalWorkouts: workouts.length,

    totalCalories,

    totalSteps,

    currentStreak,

    totalPoints,

    activeChallenges: challenges.length,

    workouts,

    challenges

}

        });

    } catch(error){

        res.status(500).json({

            success:false,
            message:error.message

        });

    }

};

module.exports={
    getDashboard };