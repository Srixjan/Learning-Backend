const userModel = require("../models/user.model")
const jwt = require("jsonwebtoken");
const crypto = require("crypto");

async function registerController(req, res) {
    const { email, name, password } = req.body;

    if (password.length <= 3) {
        res.status(400).json({
            message: "Password must be 4 character"
        })
    }

    const isUserAlreadyExists = await userModel.findOne({ email })

    if (isUserAlreadyExists) {
        return res.status(400).json({
            message: "User already exists in this email"
        })
    }

    const hashedPassword = crypto.createHash("md5").update(password).digest("hex");

    const user = await userModel.create({ email, name, password: hashedPassword });

    res.status(201).json({
        message: "User Registered Successfully!",
        user
    })
}

async function loginController(req, res) {
    const { email, password } = req.body;
    
    const user = await userModel.findOne({ email })

    if (!user) {
        return res.status(404).json({
            message: "User not found with this email address"
        })
    }

    const isPasswordMatched = user.password === crypto.createHash("md5").update(password).digest("hex");

    if(!isPasswordMatched) {
        return res.status(401).json({
            message: "Invalid password!"
        })
    }

    const token = jwt.sign({
        id: user._id
    }, process.env.JWT_SECRET)


    res.cookie("jwt_token", token)

    res.status(200).json({
        message: "User logged in successfully",
        user
    })
}

module.exports = {
    registerController,
    loginController
}