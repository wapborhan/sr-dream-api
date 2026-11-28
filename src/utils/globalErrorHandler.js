const globalErrorHandler = (err, req, res, _next) => {
  const statusCode = err.status || 500;
  console.error("Error:", err.message);

  // Render error.ejs for browser requests; return JSON for API/fetch clients
  if (req.accepts("html")) {
    return res.status(statusCode).render("error", {
      errorMessage: err.message,
      statusCode,
      stackTrace: process.env.NODE_ENV === "development" ? err.stack : null,
    });
  }

  res.status(statusCode).json({
    success: false,
    message: err.message || "Internal server error",
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
  });
};

module.exports = globalErrorHandler;
