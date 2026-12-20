require("dotenv").config();
const app = require("./src/app.js")
const connectToDB = require("./src/config/database.js");
const port = process.env.PORT;

connectToDB();

app.listen(port, () => {
    console.log("Server is running successfully on port" + {port})
})