const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({

    name:{
        type:String,
        required:true
    },

    email:{
        type:String,
        required:true,
        unique:true
    },

    password:{
        type:String,
        required:true
    },

    age:{
        type:Number,
        required:true
    },

    gender:{
        type:String,
        enum:["Male","Female","Other"],
        required:true
    },

    height:{
        type:Number,
        required:true
    },

    weight:{
        type:Number,
        required:true
    },

    goal:{
        type:String,
        required:true
    },

    points:{
        type:Number,
        default:0
    }

},{
    timestamps:true
});

module.exports = mongoose.model("User",userSchema);