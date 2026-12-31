/**
 * In-memory authentication hook for the Axios client.
 *
 * Sensitive credentials and tokens are intentionally NOT persisted in localStorage.
 * Wire these callbacks to the confirmed backend auth/session mechanism
 * (e.g., in-memory access token state or HttpOnly cookies) during auth implementation.
 */

export type AccessTokenGetter = () => string | null;
export type UnauthorizedHandler = () => void | Promise<void>;

let accessTokenGetter: AccessTokenGetter | null = null;
let unauthorizedHandler: UnauthorizedHandler | null = null;

export function registerAccessTokenGetter(getter: AccessTokenGetter | null): void {
  accessTokenGetter = getter;
}

export function getAccessToken(): string | null {
  return accessTokenGetter ? accessTokenGetter() : null;
}

export function registerUnauthorizedHandler(handler: UnauthorizedHandler | null): void {
  unauthorizedHandler = handler;
}

export function notifyUnauthorized(): void {
  if (unauthorizedHandler) {
    void unauthorizedHandler();
  }
}
