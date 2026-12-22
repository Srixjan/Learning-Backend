const crypto = require("crypto");
const userModel = require("../models/user.model.js")
const jwt = require("jsonwebtoken");

async function registerController(req, res) {
    const { username, email, password, bio, profileImage} = req.body;

    const isUsernameAlreadyExists = await userModel.findOne({
        $or: [{ username }, { email }]
    })

    if(isUsernameAlreadyExists) {
        return res.status(409).json({
            message: "Username already exists" + (isUsernameAlreadyExistse.email == email ? "Email already exists" : "Username already exists")
        })
    }

    const hash = crypto.createHash("md5").update(password).digest("hex")

    const user = await userModel.create ({
        username,
        email,
        bio,
        profileImage,
        password: hash  
    })

    const token = jwt.sign(
        { id: user._id},
        process.env.JWT_SECRET_KEY,
        {expiresIn: 'id'}
    )

    res.cookie("token", token);

    res.status(201).json({
        message: "User Registered Successfully!",
        user: {
            email: user.email,
            username: user.username,
            bio: user.bio,
            profileImage: user.profileImage,
            token
        }
    })
}

async function loginController(req, res) {
    const { username, email, password} = req.body;
    const user = await userModel.findOne({
        $or: [
            {username}, {email}
        ]
    })

    if (!user) {
        return res.status(404).json({
            message: "Password Invalid"
        })
    }

    const token = jwt.sign(
        { id: user._id },
        process.env.JWT_SECRET_KEY,
        {expiresIn: 'Id'}
    )

    res.cookie("token", token);

    res.status(200).json({
        message: "User loggedin Successfully",
        user: {
            email: user.email,
            username: user.username,
            bio: user.bio,
            profileImage: user.profileImage,
            token
        }
    })
}

module.exports = {
    registerController,
    loginController
}