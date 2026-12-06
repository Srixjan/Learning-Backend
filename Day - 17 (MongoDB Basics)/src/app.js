const express = require("express");
const authRouter = require("./routes/auth.routes");
const app = express();

app.use(express.json());

app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Backend Server is running",
    })
})

app.use("/api/auth", authRouter);

module.exports = app;