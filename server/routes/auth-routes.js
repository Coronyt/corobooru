// const express = require("express");
import express from "express";
const router = express.Router();

// const {
//     login_user,
//     signup_user,
// } = require("../controllers/auth-controllers");
import {
    login_user,
    signup_user,
} from "../controllers/auth-controllers.js";

// Login route
router.post("/login", login_user);

// Signup route
router.post("/signup", signup_user);

// module.exports = router;
export default router;