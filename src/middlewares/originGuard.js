const normalizeOrigin = (origin) => origin?.trim().replace(/\/+$/, "");

const getAllowedOrigins = () => {
  if (process.env.ALLOWED_ORIGINS) {
    return process.env.ALLOWED_ORIGINS.split(",")
      .map(normalizeOrigin)
      .filter(Boolean)
      .slice(0, 4);
  }

  return [
    process.env.CLIENT_1,
    process.env.CLIENT_2,
    process.env.CLIENT_3,
    process.env.CLIENT_4,
  ]
    .map(normalizeOrigin)
    .filter(Boolean);
};

const extractOrigin = (req) => {
  if (req.headers.origin) {
    return normalizeOrigin(req.headers.origin);
  }

  if (req.headers.referer) {
    try {
      return new URL(req.headers.referer).origin;
    } catch {
      return null;
    }
  }

  // Direct browser address-bar navigation (browsers send sec-fetch-mode: navigate, scripts/curl do not)
  if (req.headers["sec-fetch-mode"] === "navigate" && req.headers.host) {
    const proto = req.headers["x-forwarded-proto"] || req.protocol || "http";
    return normalizeOrigin(`${proto}://${req.headers.host}`);
  }

  return null;
};

const originGuard = (req, res, next) => {
  const allowedOrigins = getAllowedOrigins();
  const requestOrigin = extractOrigin(req);

  if (!requestOrigin || !allowedOrigins.includes(requestOrigin)) {
    return res.status(403).json({
      success: false,
      message: "Not authorized",
    });
  }

  next();
};

module.exports = {
  getAllowedOrigins,
  originGuard,
};
