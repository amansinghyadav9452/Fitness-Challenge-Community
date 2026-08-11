const Workout = require("../models/Workout");
const User = require("../models/User");
const Challenge = require("../models/Challenge");

const logWorkout = async (req, res) => {

    try {

        const { workoutName, workoutType, duration, calories } = req.body;

        let steps = 0;

        if (
            workoutName.toLowerCase().includes("walk") ||
            workoutName.toLowerCase().includes("run") ||
            workoutName.toLowerCase().includes("step")
        ) {
            steps = 5000;
        }

        const workout = await Workout.create({

            user: req.user.id,
            workoutName,
            duration,
            calories,
            steps

        });

        await User.findByIdAndUpdate(

            req.user.id,

            {
                $inc: {
                    points: 10
                }
            }

        );

let challengeName = "";

switch (workoutType) {

    case "Push-Up":
        challengeName = "Push-Up Challenge";
        break;

    case "Walking":
    case "Running":
        challengeName = "10K Steps Challenge";
        steps = 5000;
        break;

    case "Cycling":
        challengeName = "Cycling Marathon";
        break;

    case "Swimming":
        challengeName = "Swim Challenge";
        break;

    case "Strength":
        challengeName = "Strength Builder";
        break;

}

const challenge = await Challenge.findOne({

    name: challengeName,
    participants: req.user.id

});

if (challenge) {

    challenge.progress += 10;

    if (challenge.progress > 100) {
        challenge.progress = 100;
    }

    await challenge.save();

}

        res.status(201).json({

            success: true,
            message: "Workout Logged Successfully",
            workout

        });

    } catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};

const getWorkouts = async (req,res)=>{

    try{

        const workouts = await Workout.find({

            user:req.user.id

        }).sort({createdAt:-1});



        res.status(200).json({

            success:true,
            workouts

        });

    }catch(error){

        res.status(500).json({

            success:false,
            message:error.message

        });

    }

};

const deleteWorkout = async (req,res)=>{

    try{

        await Workout.findOneAndDelete({

            _id:req.params.id,

            user:req.user.id

        });

        res.status(200).json({

            success:true,

            message:"Workout Deleted"

        });

    }catch(error){

        res.status(500).json({

            success:false,

            message:error.message

        });

    }

};

module.exports = {
    logWorkout,
    getWorkouts,
    deleteWorkout
};