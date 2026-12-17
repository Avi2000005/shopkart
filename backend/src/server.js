const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors({
    origin: "http://localhost:3000"
}));

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "ShopKart API is running"
    });
});

app.get("/api/health", (req, res) => {
    res.status(200).json({
        status: "success",
        message: "Server is healthy"
    });
});

const PORT = process.env.PORT || 5000;

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

module.exports = app;