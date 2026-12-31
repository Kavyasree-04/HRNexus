/**
 * API contract types aligned with docs/docs/HRNexus_OpenAPI_3.1.yaml.
 * Do not invent undocumented endpoints or response payloads here.
 */

export interface BackendErrorPayload {
  code?: string;
  message?: string;
  details?: Record<string, unknown>;
  request_id?: string;
  detail?: string | Array<{ msg?: string; loc?: Array<string | number> }>;
}

export interface ApiError {
  status: number | null;
  code: string;
  message: string;
  details?: Record<string, unknown>;
  requestId?: string;
  isNetworkError: boolean;
  isTimeout: boolean;
}

export interface TokenPair {
  access_token: string;
  refresh_token?: string;
  token_type: string;
  expires_in?: number;
}
