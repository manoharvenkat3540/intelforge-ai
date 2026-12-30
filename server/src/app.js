import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

// Health Check API
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "IntelForge AI server is running"
    });
});

// Project Information API — Add this section
app.get("/api/info", (req, res) => {
    res.status(200).json({
        project: "IntelForge AI",
        version: "1.0.0",
        environment: process.env.NODE_ENV,
        status: "active",
        developer: "Manohar",
        technology: "MERN + AI"
    });
});

export default app;