const crypto = require("crypto");

const verifyApiKey = (req, res, next) => {
  const expectedKey = process.env.API_KEY;
  const providedKey = req.headers["x-api-key"] || req.query.apiKey;

  if (!expectedKey || typeof providedKey !== "string") {
    return res.status(401).json({
      success: false,
      message: "Invalid or missing API key",
    });
  }

  const expectedBuf = Buffer.from(expectedKey);
  const providedBuf = Buffer.from(providedKey);

  if (
    expectedBuf.length !== providedBuf.length ||
    !crypto.timingSafeEqual(expectedBuf, providedBuf)
  ) {
    return res.status(401).json({
      success: false,
      message: "Invalid or missing API key",
    });
  }

  next();
};

module.exports = verifyApiKey;
