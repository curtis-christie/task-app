/*
  ================================
  API Error
  ================================

  ApiError gives the frontend a predictable error shape when
  the backend returns a failed response.
*/

export class ApiError extends Error {
  constructor(message, code = "API_ERROR", details = [], status = 500) {
    super(message);

    this.name = "ApiError";
    this.code = code;
    this.details = details;
    this.status = status;
  }
}
