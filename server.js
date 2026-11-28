require("dotenv").config();

const express = require("express");
const path = require("path");
const session = require("express-session");
const database = require("./app/model/db");
const apiRoutes = require("./app/controller/api");

const app = express();
const PORT = 3000;

// Parse JSON requests
app.use(express.json());

// Configure login sessions
app.use(session({
    name: "borderlands.sid",
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        maxAge: 1000 * 60 * 60 * 24
    }
}));

// API routes
app.use("/api", apiRoutes);

// Check if the user is logged in
function requireLogin(req, res, next) {
    res.set("Cache-Control", "no-store");

    if (!req.session.userId) {
        return res.redirect("/login.html");
    }

    next();
}

// Protected private pages
app.get("/my-builds.html", requireLogin, function (req, res) {
    res.sendFile(path.join(__dirname, "my-builds.html"));
});

app.get("/create-build.html", requireLogin, function (req, res) {
    res.sendFile(path.join(__dirname, "create-build.html"));
});

app.get("/edit-build.html", requireLogin, function (req, res) {
    res.sendFile(path.join(__dirname, "edit-build.html"));
});

// Serve website files
app.use("/CSS", express.static(path.join(__dirname, "CSS")));
app.use("/Images", express.static(path.join(__dirname, "Images")));
app.use("/JS", express.static(path.join(__dirname, "JS")));

// Public homepage
app.get("/", function (req, res) {
    res.sendFile(path.join(__dirname, "index.html"));
});

// Public pages
const publicPages = [
    "index.html",
    "builds.html",
    "login.html",
    "register.html",
    "vault-hunter-details.html",
    "vault-hunters.html",
    "weapon-details.html",
    "weapons.html"
];

publicPages.forEach(function (page) {
    app.get("/" + page, function (req, res) {
        res.sendFile(path.join(__dirname, page));
    });
});

// API status
app.get("/api", function (req, res) {
    res.json({
        message: "Borderlands 4 Vault Hunter Hub API is running!"
    });
});

// Test MySQL connection
database.testConnection();

// Start server
app.listen(PORT, function () {
    console.log(`Server running at http://localhost:${PORT}`);
});