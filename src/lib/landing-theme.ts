/** System `--primary` / favicon tile. Same hex on the LP chrome. */
export const APP_THEME_COLOR = "#005589";

/** Public LP `theme-color` matches the panel primary. */
export const LANDING_THEME_COLOR = APP_THEME_COLOR;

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
