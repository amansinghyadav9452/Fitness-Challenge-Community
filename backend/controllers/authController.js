const jwt = require("jsonwebtoken");
const User = require("../models/User");
const bcrypt = require("bcrypt");
const register = async (req, res) => {
    try {

        const {name,email,password,age,gender,height,weight,goal} = req.body;

if(!name ||!email ||!password ||!age ||!gender ||!height ||!weight ||!goal){

    return res.status(400).json({
        success:false,
        message:"All fields are required"
    });
}

        const existingUser = await User.findOne({ email });

        if (existingUser) {

            return res.status(400).json({
                success: false,
                message: "User already exists"
            });

        }

const hashedPassword = await bcrypt.hash(password, 10);

const user = await User.create({

    name, email,
    password:hashedPassword,
    age, gender, height,
    weight, goal

});

        res.status(201).json({

            success: true,
            message: "User Registered Successfully",

user:{

    _id:user._id,
    id:user._id,

    name:user.name,

    email:user.email,

    age:user.age,

    gender:user.gender,

    height:user.height,

    weight:user.weight,

    goal:user.goal,

    points:user.points

}

        });

    } catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};

const login = async (req, res) => {

    try {
        const { email, password } = req.body;

        console.log("Login Email:", email);

        if (!email || !password) {

            return res.status(400).json({
                success: false,
                message: "Email and Password are required"
            });

        }

const user = await User.findOne({ email });

if (!user) {
    return res.status(404).json({
        success: false,
        message: "User not found"
    });
}

const isMatch = await bcrypt.compare(password, user.password);

console.log("Password Match:", isMatch);

        if (!isMatch) {

            return res.status(401).json({
                success: false,
                message: "Invalid Password"
            });

        }

const token = jwt.sign(
    {
        id: user._id,
        email: user.email
    },
    process.env.JWT_SECRET,
    {
        expiresIn: "7d"
    }
);

res.status(200).json({

    success: true,

    message: "Login Successful",

    token,

user:{

    _id:user._id,
    id:user._id,

    name:user.name,

    email:user.email,

    age:user.age,

    gender:user.gender,

    height:user.height,

    weight:user.weight,

    goal:user.goal,

    points:user.points

}

});

    } catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};

const getProfile = async (req, res) => {

    try {

        const user = await User.findById(req.user.id).select("-password");

        res.status(200).json({
            success: true,
            user
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

const updateProfile = async (req, res) => {

    try {

        const { name, age, height, weight, goal } = req.body;

        const user = await User.findById(req.user.id);

        if (!user) {

            return res.status(404).json({
                success: false,
                message: "User not found"
            });

        }

user.name = name || user.name;
user.age = age || user.age;
user.height = height || user.height;
user.weight = weight || user.weight;
user.goal = goal || user.goal;

        await user.save();

        res.status(200).json({

            success: true,
            message: "Profile Updated Successfully",
            user

        });

    } catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};
module.exports = {
    register,
    login,
    getProfile,
    updateProfile
};