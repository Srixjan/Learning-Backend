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

    res.cookie("token", )
}