const express = require("express");
const app = express();
const port = process.env.PORT;

app.use(express.json());

app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Hello from expresss server ;)",
        port
    })
})

module.exports = app;