const express = require("express");
const userModel = require("../models/user.model");
const authRouter = express.Router();

authRouter.post("/register", async (req, res) => {

    const { username, password } = req.body;

    const user = await userModel.create({
        username,
        password
    })

    res.status(200).json({
        success: true,
        message: "User Registered Successfully",
        user
    })
})

authRouter.post("/login", async (req, res) => {
    const { username, password } = req.body;

    const user = await userModel.find({ username });
    if (password !== user[0].password) {
        res.status(200).json({
            success: false,
            message: "Unauthorized"
        })
    }

    res.status(200).json({
        success: true,
        message: "Authorized"
    })
})

module.exports = authRouter