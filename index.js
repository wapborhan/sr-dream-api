require("dotenv").config();
const http = require("http");
const app = require("./src/app");
const connectDB = require("./src/db/connectDB");

const port = process.env.PORT || 3300;

if (require.main === module) {
  const server = http.createServer(app);

  const main = async () => {
    await connectDB();
    server.listen(port, () => {
      console.log(
        `Server is running on port ${port}, Following link http://localhost:${port}`,
      );
    });
  };

  main();
}

module.exports = app;
