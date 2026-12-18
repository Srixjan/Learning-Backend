const mongoose = require("mongoose");

async function connectToDB() {
    return await mongoose.connect(process.env.MONGO_URI).then(() => {
        console.log("Connect to MongoDB!");
    })
}

module.exports = connectToDB;