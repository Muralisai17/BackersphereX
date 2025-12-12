const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));
const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const Project = require("../models/Project");
const User = require("../models/User");

/* AUTH MIDDLEWARE */
function auth(req, res, next) {
    const token = req.headers["authorization"];
    if (!token) return res.status(401).json({ msg: "No token provided" });

    try {
        const decoded = jwt.verify(token, "SECRET_KEY");
        req.userId = decoded.id;
        next();
    } catch (err) {
        return res.status(401).json({ msg: "Invalid token" });
    }
}

/* ADMIN CHECK MIDDLEWARE */
async function isAdmin(req, res, next) {
    try {
        const user = await User.findById(req.userId);
        if (!user || user.role !== "admin") {
            return res.status(403).json({ msg: "Admin access only" });
        }
        next();
    } catch (err) {
        return res.status(500).json({ msg: "Server error", err });
    }
}

/* CREATE PROJECT WITH AI SCORE */
router.post("/create", auth, async (req, res) => {
    try {
        const { title, description, goalAmount, category } = req.body;

        // CALL AI SERVICE
        const aiResponse = await fetch("http://localhost:8000/score", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ description })
        });

        const aiData = await aiResponse.json();
        const aiScore = aiData.aiScore || 0;

        const project = new Project({
            title,
            description,
            goalAmount,
            category,
            aiScore,
            creator: req.userId
        });

        await project.save();
        res.json({ msg: "Project submitted with AI score!", project });

    } catch (err) {
        res.status(500).json({ msg: "Server error", err });
    }
});

/* APPROVE PROJECT */
router.put("/approve/:id", auth, isAdmin, async (req, res) => {
    try {
        const updated = await Project.findByIdAndUpdate(
            req.params.id,
            { status: "approved" },
            { new: true }
        );
        res.json({ msg: "Project approved!", project: updated });
    } catch (err) {
        res.status(500).json({ msg: "Server error", err });
    }
});

/* REJECT PROJECT */
router.put("/reject/:id", auth, isAdmin, async (req, res) => {
    try {
        const updated = await Project.findByIdAndUpdate(
            req.params.id,
            { status: "rejected" },
            { new: true }
        );
        res.json({ msg: "Project rejected!", project: updated });
    } catch (err) {
        res.status(500).json({ msg: "Server error", err });
    }
});

/* GET ALL PROJECTS */
// ⭐ GET ALL APPROVED PROJECTS
router.get("/approved", async (req, res) => {
  try {
    const projects = await Project.find({ status: "approved" });
    res.json(projects);
  } catch (err) {
    res.status(500).json({ msg: "Server Error" });
  }
});
// ⭐ GET ALL PENDING PROJECTS
router.get("/pending", async (req, res) => {
  try {
    const projects = await Project.find({ status: "pending" });
    res.json(projects);
  } catch (err) {
    res.status(500).json({ msg: "Server Error" });
  }
});


module.exports = router;
