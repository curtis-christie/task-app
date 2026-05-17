/*
  ================================
  Application Error Class
  ================================

  AppError represents errors we intentionally create,
  such as validation failures and missing resources.
*/

export class AppError extends Error {
  constructor(statusCode, message, code, details = []) {
    super(message);

    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
    this.isOperational = true;

    /*
      Keep the stack trace focused on where the AppError was created.
      This helps debugging without changing the client response.
    */
    Error.captureStackTrace?.(this, AppError);
  }
}

/*
  ================================
  Error Factory Helpers
  ================================

  These helpers keep route files readable and prevent repeated
  error response objects throughout the backend.
*/

export function createValidationError(message, details = []) {
  return new AppError(400, message, "VALIDATION_ERROR", details);
}

export function createNotFoundError(message = "Resource not found.") {
  return new AppError(404, message, "TASK_NOT_FOUND", []);
}

/*
  ================================
  Express Error Handler
  ================================

  This middleware is the final place errors are converted into
  safe JSON responses for the client.
*/

export function errorHandler(error, req, res, next) {
  const isKnownError = error instanceof AppError;

  /*
    Log the original error on the server.
    The client should not receive raw stack traces or database details.
  */
  console.error(error);

  if (isKnownError) {
    return res.status(error.statusCode).json({
      error: {
        message: error.message,
        code: error.code,
        details: error.details,
      },
    });
  }

  /*
    Unexpected errors become safe 500 responses.
    This protects internal implementation details.
  */
  return res.status(500).json({
    error: {
      message: "Something went wrong on the server.",
      code: "INTERNAL_ERROR",
      details: [],
    },
  });
}
