const mongoose = require("mongoose");
require("dotenv").config();

const getConnectionString = () => {
  if (process.env.NODE_ENV === "development") {
    return process.env.DATABASE_LOCAL;
  }

  let connectionUrl = process.env.DATABASE_PROD || "";
  connectionUrl = connectionUrl.replace(
    "<username>",
    process.env.DATABASE_PROD_USERNAME ||
      process.env.DATABASE_LOCAL_USERNAME ||
      "",
  );
  connectionUrl = connectionUrl.replace(
    "<password>",
    process.env.DATABASE_PROD_PASSWORD ||
      process.env.DATABASE_LOCAL_PASSWORD ||
      "",
  );
  return connectionUrl;
};

let connectionPromise = null;

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (!connectionPromise) {
    const mongoURI = getConnectionString();
    connectionPromise = mongoose
      .connect(mongoURI, { dbName: process.env.DB_NAME })
      .then((conn) => {
        console.log("Connected to Database.");
        return conn;
      })
      .catch((error) => {
        connectionPromise = null;
        throw error;
      });
  }

  return connectionPromise;
};

module.exports = connectDB;
