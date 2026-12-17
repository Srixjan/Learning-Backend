const express = require("express");
const authRouter = require("./routes/auth.routes");

app.use(express.json());
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Backend running!" 
    })
})

app.use("/api/auth", authRouter);
module.exports = app;