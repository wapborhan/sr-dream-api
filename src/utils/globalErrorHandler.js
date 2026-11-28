const globalErrorHandler = (err, req, res, _next) => {
  const statusCode = err.status || 500;
  console.error("Error:", err.message);

  // Return JSON for API routes
  if (req.originalUrl.startsWith("/v1")) {
    return res.status(statusCode).json({
      success: false,
      message: err.message || "Internal server error",
      ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
    });
  }

  // Render the error.ejs template for browser routes
  res.status(statusCode).render("error", {
    errorMessage: err.message,
    statusCode,
    stackTrace: process.env.NODE_ENV === "development" ? err.stack : null,
  });
};

module.exports = globalErrorHandler;
