const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const { getAllowedOrigins } = require("./originGuard");

const applyMiddlewares = (app) => {
  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: "cross-origin" },
    }),
  );

  app.use(
    cors({
      origin: (origin, callback) => {
        if (!origin) {
          return callback(null, false);
        }

        const allowedOrigins = getAllowedOrigins();
        const normalizedOrigin = origin.trim().replace(/\/+$/, "");

        if (allowedOrigins.includes(normalizedOrigin)) {
          return callback(null, true);
        }

        return callback(null, false);
      },
      credentials: true,
    }),
  );

  app.use(express.json());
};

module.exports = applyMiddlewares;
