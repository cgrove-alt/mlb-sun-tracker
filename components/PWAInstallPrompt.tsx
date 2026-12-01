'use client';

/**
 * Custom install banner is intentionally disabled (the browser's own install
 * UI handles PWA installation cleanly without intercepting `beforeinstallprompt`
 * via `e.preventDefault()`). Kept as a no-op export so existing dynamic imports
 * stay compatible.
 */
export default function PWAInstallPrompt() {
  return null;
}
