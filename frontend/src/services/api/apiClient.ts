import axios, { type AxiosError, type AxiosInstance, type InternalAxiosRequestConfig } from 'axios';
import type { ApiError, BackendErrorPayload } from '../../types/api';
import { getApiBaseUrl } from '../../utils/env';
import { getAccessToken, notifyUnauthorized } from './authTokenProvider';

const REQUEST_TIMEOUT_MS = 15_000;

/**
 * Normalizes Axios/FastAPI errors into a consistent ApiError shape
 * matching docs/docs/HRNexus_OpenAPI_3.1.yaml (#/components/schemas/Error).
 */
export function normalizeApiError(error: unknown): ApiError {
  if (!axios.isAxiosError<BackendErrorPayload>(error)) {
    return {
      status: null,
      code: 'UNKNOWN_ERROR',
      message: error instanceof Error ? error.message : 'An unexpected error occurred.',
      isNetworkError: false,
      isTimeout: false,
    };
  }

  const axiosError = error as AxiosError<BackendErrorPayload>;
  const isTimeout = axiosError.code === 'ECONNABORTED';
  const isNetworkError = !axiosError.response && !isTimeout;

  if (isTimeout) {
    return {
      status: null,
      code: 'REQUEST_TIMEOUT',
      message: 'The request timed out. Please try again.',
      isNetworkError: false,
      isTimeout: true,
    };
  }

  if (isNetworkError) {
    return {
      status: null,
      code: 'NETWORK_ERROR',
      message: 'Unable to reach the backend server.',
      isNetworkError: true,
      isTimeout: false,
    };
  }

  const status = axiosError.response?.status ?? null;
  const payload = axiosError.response?.data;

  let message = payload?.message;
  if (!message && typeof payload?.detail === 'string') {
    message = payload.detail;
  } else if (!message && Array.isArray(payload?.detail) && payload.detail.length > 0) {
    message = payload.detail.map((item) => item.msg).filter(Boolean).join('; ');
  }

  return {
    status,
    code: payload?.code ?? `HTTP_${status ?? 'ERROR'}`,
    message: message || axiosError.message || 'Request failed.',
    details: payload?.details,
    requestId: payload?.request_id,
    isNetworkError: false,
    isTimeout: false,
  };
}

/**
 * Shared Axios instance for HRNexus FastAPI backend communication (/api/v1/*).
 *
 * Authentication note:
 * - Bearer token is read from an in-memory provider (never localStorage).
 * - Set `withCredentials: true` if the backend confirms cookie-based refresh/session auth.
 */
export const apiClient: AxiosInstance = axios.create({
  baseURL: getApiBaseUrl(),
  timeout: REQUEST_TIMEOUT_MS,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = getAccessToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(normalizeApiError(error)),
);

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const normalized = normalizeApiError(error);
    if (normalized.status === 401) {
      notifyUnauthorized();
    }
    return Promise.reject(normalized);
  },
);
