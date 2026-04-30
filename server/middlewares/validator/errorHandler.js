const ErrorHandler = require('../../utils/errorHandler');

module.exports = (err, req, res, next) => {
    err.statusCode = err.statusCode || 500;
    err.message = err.message || 'Internal Server Error';

    // Wrong MongoDB ID error
    if (err.name === 'CastError') {
        err = new ErrorHandler(`Resource not found. Invalid: ${err.path}`, 400);
    }

    // Mongoose duplicate key error
    if (err.code === 11000) {
        const field = Object.keys(err.keyValue)[0];
        err = new ErrorHandler(`Duplicate field value: ${field}. Please use a different value.`, 400);
    }

    // Wrong JWT error
    if (err.name === 'JsonWebTokenError') {
        err = new ErrorHandler('JSON Web Token is invalid. Please log in again.', 401);
    }

    // JWT expired error
    if (err.name === 'TokenExpiredError') {
        err = new ErrorHandler('JSON Web Token has expired. Please log in again.', 401);
    }

    res.status(err.statusCode).json({
        success: false,
        message: err.message,
    });
};
