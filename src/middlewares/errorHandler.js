function errorHandler(err, req, res, next) {
  const status = Number(err.statusCode || err.status || 500);

  const payload = {
    error: {
      message: err.message || "Internal Server Error",
    },
  };

  if (process.env.NODE_ENV !== "production") {
    payload.error.stack = err.stack;
  }

  res.status(status).json(payload);
}

export { errorHandler };

