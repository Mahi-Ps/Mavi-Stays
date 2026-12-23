

const express = require("express");
const router = express.Router();
const passport = require("passport");
const User = require("../models/user.js");
const { saveReturnTo } = require("../middleware.js");
const usersController = require("../controllers/users.js");
// Signup page
router.get("/signup", (req, res) => {
    res.render("users/signup.ejs");
});

// Register user
router.post("/signup", usersController.signup);

// Login page
router.get("/login", (req, res) => {
    res.render("users/login.ejs");
});

// Login user
router.post(
    "/login",
    saveReturnTo,
    passport.authenticate("local", {
        failureRedirect: "/user/login",
        failureFlash: true
    }),
    usersController.login
);

// Logout user
router.get("/logout", usersController.logout);

       
module.exports = router;
