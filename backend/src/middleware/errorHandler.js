export function notFoundHandler(req, res) {
  res.status(404).json({ error: `Route not found: ${req.method} ${req.originalUrl}` });
}

export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);
  console.error(error);
  const status = error.status || 500;
  res.status(status).json({
    error: status === 500 ? "An unexpected server error occurred." : error.message,
  });
}
