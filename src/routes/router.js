const { originGuard } = require("../middlewares/originGuard");
const verifyApiKey = require("../middlewares/apiKey");
const userRouter = require("./user");
const JobsRouter = require("./srjobs");
const brandshopRouter = require("./brandshop");
const srhostelRouter = require("./srhostel");
const sociallinksRouter = require("./sociallinks");

const routers = [
  ["/users", userRouter],
  ["/srjobs", JobsRouter],
  ["/brandshop", brandshopRouter],
  ["/srhostel", srhostelRouter],
  ["/sociallinks", sociallinksRouter],
];

const applyRouter = (app) => {
  routers.forEach(([path, router]) => {
    app.use(`/v1${path}`, originGuard, verifyApiKey, router);
  });
};

module.exports = applyRouter;
