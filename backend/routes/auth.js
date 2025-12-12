const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const router = express.Router();

// REGISTER
router.post("/register", async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        // check if user exists
        const existing = await User.findOne({ email });
        if (existing) return res.status(400).json({ msg: "User already exists" });

        // hash password
        const hashed = await bcrypt.hash(password, 10);

        // create user
        const user = new User({ name, email, password: hashed, role });
        await user.save();

        res.json({ msg: "Registered Successfully!" });
    } catch (err) {
        res.status(500).json({ msg: "Server Error", err });
    }
});

// LOGIN
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ msg: "Invalid email" });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ msg: "Incorrect password" });

        const token = jwt.sign({ id: user._id }, "SECRET_KEY");

        res.json({ msg: "Login Successful!", token });
    } catch (err) {
        res.status(500).json({ msg: "Server Error", err });
    }
});

module.exports = router;
