/**
 * Template: TypeScript API Service
 * Usage: Copy pattern into frontend/src/services/<resource>Service.ts
 *
 * Base fetch wrapper lives in frontend/src/services/api.ts
 * Resource-specific service lives in frontend/src/services/<resource>Service.ts
 */

// ─── frontend/src/services/api.ts ────────────────────────────────────────────

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export async function apiFetch<T>(
  path: string,
  options?: RequestInit,
): Promise<T> {
  const url = `${API_BASE_URL}${path}`;

  const response = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      ...(options?.headers ?? {}),
    },
    ...options,
  });

  if (!response.ok) {
    let detail = `HTTP ${response.status}`;
    try {
      const body = await response.json();
      detail = body.detail ?? detail;
    } catch {
      // non-JSON error body — use status string
    }
    throw new ApiError(response.status, detail);
  }

  return response.json() as Promise<T>;
}


// ─── frontend/src/services/<resource>Service.ts ───────────────────────────────
// Copy this section into its own file and replace <Resource> placeholders.

import { apiFetch, ApiError } from "./api";
import type { <Resource>Request, <Resource>Response } from "../types/<resource>";

/**
 * Submit a new <resource> request to the backend.
 * Returns the created <Resource>Response on success.
 * Throws ApiError with status code on failure.
 */
export async function submit<Resource>Request(
  data: <Resource>Request,
): Promise<<Resource>Response> {
  return apiFetch<<Resource>Response>("/api/v1/<resource>s/", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

// ─── frontend/src/types/<resource>.ts ─────────────────────────────────────────
// Type definitions matching the Pydantic schemas in backend/schemas/<resource>.py

export interface <Resource>Request {
  name: string;
  email: string;
  restaurant_name: string;
  phone?: string;
}

export interface <Resource>Response {
  id: number;
  name: string;
  email: string;
  restaurant_name: string;
  phone: string | null;
  created_at: string; // ISO 8601 datetime string
}
