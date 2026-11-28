const express = require("express");
const cors = require("cors");

const applyMiddlewares = (app) => {
  app.use(
    cors({
      origin: [process.env.LOCAL_CLIENT, process.env.CLIENT],
      credentials: true,
    })
  );
  app.use(express.json());
};
module.exports = applyMiddlewares;
