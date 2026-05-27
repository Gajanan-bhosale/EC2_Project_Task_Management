const errorMiddleware = (err, req, res, next) => {
  return res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || "Server error",
    errors: err.errors || [],
  });
};

export default errorMiddleware;
