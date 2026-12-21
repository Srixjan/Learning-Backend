const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        unique: [true, "Username already exists"],
        required: [true, "Username is required!"]
    },
    email: {
        type: String,
        unique: [true, "Email already exists"],
        required: [true, "Email is required"]
    },
    password: {
        type: String,
        required: [true, "Password is required"]
    },
    bio: {
        type: String
    },
    profileImage: {
        type: String,
        default: "https://img.magnific.com/free-vector/blue-circle-with-white-user_78370-4707.jpg"
    }
})

const userModel = mongoose.model("users", userSchema)

module.exports = userModel;