// const express = require("express");
// const morgan = require("morgan");
// const mongoose = require("mongoose");
import express from "express";
import morgan from "morgan";
import mongoose from "mongoose";

// require("dotenv").config();
import "./env.js";

// Importing Express route handlers
// const auth_routes = require("./routes/auth-routes");
// const mult_routes = require("./routes/mult-routes");
import auth_routes from "./routes/auth-routes.js";
import mult_routes from "./routes/mult-routes.js";

// Creating Express app
const app = express();

// Connecting to MongoDB
mongoose.connect(process.env.CLUSTER)
    .then(() => {
        // Listening at .env port
        app.listen(process.env.PORT, () => {
            console.log("Listening at port " + process.env.PORT);
        });
    })
    .catch((err) => {
        console.log(err);
    });

// Initializing middleware
app.use(morgan("dev"));
app.use(express.json());

// Unprotected endpoints
app.use("/api", auth_routes);

// Protected endpoints
// TODO - Need to implement auth-validate middleware and use() here for API protection

app.use("/api", mult_routes);