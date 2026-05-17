import { ApiError } from "./apiError";

/*
  ================================
  API Base URL
  ================================

  Vite exposes VITE_* variables through import.meta.env.
  The fallback keeps local development working if .env is missing.
*/

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:5000/api";

/*
  ================================
  JSON Parsing Helper
  ================================

  Some responses may have no body. This helper avoids crashing
  when response.json() has nothing to parse.
*/

async function parseJsonResponse(response) {
  const text = await response.text();

  if (!text) {
    return null;
  }

  return JSON.parse(text);
}

/*
  ================================
  API Request Helper
  ================================

  This function owns fetch, JSON parsing, and backend error normalization.
  Feature-specific API functions can stay small and readable.
*/

export async function apiRequest(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  const body = await parseJsonResponse(response);

  /*
    If the backend returns an error response, convert it into
    an ApiError so components can handle failures consistently.
  */
  if (!response.ok) {
    const error = body?.error;

    throw new ApiError(
      error?.message ?? "Request failed.",
      error?.code ?? "API_ERROR",
      error?.details ?? [],
      response.status,
    );
  }

  return body;
}
