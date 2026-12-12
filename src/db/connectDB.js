const dns = require("node:dns");

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const mongoose = require("mongoose");
require("dotenv").config();

const getConnectionString = () => {
  if (process.env.NODE_ENV === "development") {
    return process.env.DATABASE_LOCAL;
  }

  let connectionUrl = process.env.DATABASE_PROD || "";

  connectionUrl = connectionUrl.replace(
    "<db_username>",
    encodeURIComponent(process.env.DATABASE_PROD_USERNAME || ""),
  );

  connectionUrl = connectionUrl.replace(
    "<db_password>",
    encodeURIComponent(process.env.DATABASE_PROD_PASSWORD || ""),
  );

  return connectionUrl;
};

let connectionPromise = null;

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (!connectionPromise) {
    connectionPromise = mongoose
      .connect(getConnectionString(), {
        dbName: process.env.DB_NAME,
        serverSelectionTimeoutMS: 10000,
      })
      .then(() => {
        console.log("MongoDB Connected Successfully!");
        return mongoose.connection;
      })
      .catch((error) => {
        connectionPromise = null;
        console.error("MongoDB Connection Failed:", error.message);
        throw error;
      });
  }

  return connectionPromise;
};

module.exports = connectDB;
