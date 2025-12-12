const express = require("express");
const cors = require("cors");
const connectDB = require("./db");

// Import Routes
const authRoutes = require("./routes/auth");
const projectRoutes = require("./routes/projects");

const app = express();
const cors = require("cors");
app.use(cors());
app.options("*", cors());

// Middlewares
app.use(cors());
app.use(express.json());

// Connect to Database
connectDB();

// Test Root Route
app.get("/", (req, res) => {
    res.send("BackerSphereX Backend + Database Working!");
});

// Use Routes
app.use("/auth", authRoutes);
app.use("/projects", projectRoutes);

// Start Server
app.listen(4000, () => {
    console.log("Server running on http://localhost:4000");
});
