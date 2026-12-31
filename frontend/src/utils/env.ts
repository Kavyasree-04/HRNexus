/**
 * Confirmed API prefix from docs/docs/HRNexus_OpenAPI_3.1.yaml
 * (servers[].url = "http://localhost:8000/api/v1").
 */
export const API_VERSION_PREFIX = '/api/v1';

const DEFAULT_DEV_API_ORIGIN = 'http://localhost:8000';

/**
 * Resolves the backend origin from VITE_API_BASE_URL without exposing any secrets.
 * Falls back to http://localhost:8000 only in local development when the env var is unset.
 */
export function getRawApiBaseUrl(): string {
  const configured = import.meta.env.VITE_API_BASE_URL?.trim();
  if (configured) {
    return configured.replace(/\/+$/, '');
  }
  return import.meta.env.DEV ? DEFAULT_DEV_API_ORIGIN : '';
}

/**
 * Normalizes the Axios baseURL so "/api/v1" is appended exactly once.
 */
export function getApiBaseUrl(): string {
  const raw = getRawApiBaseUrl();
  if (!raw) {
    return API_VERSION_PREFIX;
  }
  if (raw.endsWith(API_VERSION_PREFIX)) {
    return raw;
  }
  return `${raw}${API_VERSION_PREFIX}`;
}

export function isApiBaseUrlConfigured(): boolean {
  return Boolean(import.meta.env.VITE_API_BASE_URL?.trim());
}
