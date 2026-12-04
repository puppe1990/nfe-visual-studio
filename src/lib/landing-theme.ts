/** System `--primary` / favicon tile. Keep this on the authenticated shell. */
export const APP_THEME_COLOR = "#005589";

/** `.landing` paper (`oklch(0.96 0.015 90)`), measured from the live LP. */
export const LANDING_THEME_COLOR = "#f6f2e7";

export function themeColorForPath(pathname: string): string {
  return isLandingThemePath(pathname) ? LANDING_THEME_COLOR : APP_THEME_COLOR;
}

export function isLandingThemePath(pathname: string): boolean {
  const normalized = normalizeTrailingSlash(pathname);
  if (
    normalized === "/" ||
    normalized === "/login" ||
    normalized === "/cadastro" ||
    normalized === "/blog"
  ) {
    return true;
  }
  return normalized.startsWith("/blog/") && normalized.length > "/blog/".length;
}

function normalizeTrailingSlash(pathname: string): string {
  return pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
}
