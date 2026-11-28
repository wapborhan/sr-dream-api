const express = require("express");
const app = express();

const path = require("path");
require("dotenv").config();

const applyMiddlewares = require("./middlewares");
const connectDB = require("./db/connectDB");
const globalErrorHandler = require("./utils/globalErrorHandler");
const applyRouter = require("./routes/router");

// midlewares
applyMiddlewares(app);

//serve client side file path
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "./public"));
app.use(express.static(path.join(__dirname, "../client/html")));
app.use(express.static(path.join(__dirname, "./public")));

//Frontpage & SPA routes
app.get(["/", "/about", "/sr-dream-api"], (req, res) => {
  res.sendFile(path.join(__dirname, "../client/html/index.html"));
});

// Ensure DB connection for API routes (serverless-safe)
app.use("/v1", async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    next(error);
  }
});

//  All Routes
applyRouter(app);

// handling all (get,post,update,delete.....) unhandled routes
app.all("*", (req, res, next) => {
  const error = new Error(`Can't find ${req.originalUrl} on the server`);
  error.status = 404;
  next(error);
});

// error handling middleware
app.use(globalErrorHandler);

module.exports = app;
