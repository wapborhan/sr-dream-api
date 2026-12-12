const dns = require("node:dns");

// Use Google DNS instead of router DNS
dns.setServers(["8.8.8.8", "8.8.4.4"]);

require("dotenv").config();
const mongoose = require("mongoose");

const uri = process.env.DATABASE_PROD.replace(
  "<db_username>",
  encodeURIComponent(process.env.DATABASE_PROD_USERNAME),
).replace(
  "<db_password>",
  encodeURIComponent(process.env.DATABASE_PROD_PASSWORD),
);

async function testConnection() {
  try {
    // First test DNS from Node.js
    const records = await dns.promises.resolveSrv(
      "_mongodb._tcp.cluster0.7dbji.mongodb.net",
    );

    console.log("DNS SRV Records:", records);

    // Then connect to MongoDB
    await mongoose.connect(uri, {
      dbName: process.env.DB_NAME,
      serverSelectionTimeoutMS: 10000,
    });

    console.log("MongoDB Connected Successfully!");
  } catch (error) {
    console.error("Connection Error:", error);
  } finally {
    await mongoose.disconnect().catch(() => {});
  }
}

testConnection();
