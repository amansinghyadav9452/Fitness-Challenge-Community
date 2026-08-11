const mongoose = require("mongoose");

const challengeSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    duration: {
        type: String,
        required: true
    },

    reward: {
        type: String,
        required: true
    },
       category: {
    type: String,
    required: true
},

    progress: {
        type: Number,
        default: 0
    },

    participants: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }]

},{
    timestamps:true
});

module.exports = mongoose.model("Challenge", challengeSchema);