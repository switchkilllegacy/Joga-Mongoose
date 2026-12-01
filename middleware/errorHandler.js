class ErrorHandler {
  handleError = (error, req, res, next) => {
    if (res.headersSent) {
      return next(error);
    }

    let statusCode = error.statusCode || error.status;
    if (!statusCode && error.name === 'ValidationError') {
      statusCode = 400;
    } else if (!statusCode && error.name === 'CastError') {
      statusCode = 400;
    } else if (!statusCode && error.code === 11000) {
      statusCode = 409;
    } else if (!statusCode) {
      statusCode = 500;
    }

    res.status(statusCode).json({
      error:
        statusCode >= 500
          ? 'Internal server error'
          : error.message || 'Request failed',
    });
  };
}

module.exports = ErrorHandler;
