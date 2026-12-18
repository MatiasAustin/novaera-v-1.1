// lib/admin-auth.ts

export const ADMIN_CREDENTIALS = {
  email: "novaeracreative@gmail.com",
  password: "Novaera123",
  name: "Novaera Admin",
  role: "Admin" as const
};

export const ADMIN_COOKIE_NAME = "novaera_admin_session";
export const ADMIN_SESSION_SECRET = "novaera_sec_token_99218_auth";

/**
 * Validates admin login credentials
 */
export function validateAdminCredentials(email: string, password: string): boolean {
  if (!email || !password) return false;
  return (
    email.trim().toLowerCase() === ADMIN_CREDENTIALS.email.toLowerCase() &&
    password === ADMIN_CREDENTIALS.password
  );
}

/**
 * Creates a simple deterministic session token for admin verification
 */
export function createAdminSessionToken(): string {
  const timestamp = Date.now().toString();
  return `${ADMIN_SESSION_SECRET}_${timestamp}`;
}

/**
 * Verifies if a token is a valid admin session token
 */
export function verifyAdminSessionToken(token: string | null | undefined): boolean {
  if (!token) return false;
  return token.startsWith(ADMIN_SESSION_SECRET);
}

/**
 * Client-side helper to check if admin is logged in
 */
export function isClientAdminAuthenticated(): boolean {
  if (typeof window === "undefined") return false;
  const stored = localStorage.getItem("novaera_admin_logged_in");
  return stored === "true";
}

/**
 * Client-side helper to set login state
 */
export function setClientAdminSession(user: { name: string; email: string; role: string }) {
  if (typeof window === "undefined") return;
  localStorage.setItem("novaera_admin_logged_in", "true");
  localStorage.setItem("novaera_admin_user", JSON.stringify(user));
  window.dispatchEvent(new Event("admin_auth_change"));
}

/**
 * Client-side helper to clear login state
 */
export function clearClientAdminSession() {
  if (typeof window === "undefined") return;
  localStorage.removeItem("novaera_admin_logged_in");
  localStorage.removeItem("novaera_admin_user");
  window.dispatchEvent(new Event("admin_auth_change"));
}
