const mongoose = require("mongoose");

const workoutSchema = new mongoose.Schema({

    user:{

        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true

    },

    workoutName:{
        type:String,
        required:true
    },

    duration:{
        type:Number,
        required:true
    },

    calories:{
        type:Number,
        required:true
    },

    steps:{
        type:Number,
        default:5000
    },

    date:{
        type:Date,
        default:Date.now
    }

},{
    timestamps:true
});

module.exports = mongoose.model("Workout",workoutSchema);