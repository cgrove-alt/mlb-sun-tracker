export const CriticalStylesInline = () => {
  // Critical CSS for above-the-fold layout stability and fixed-header clearance
  const criticalCSS = `
    /* Critical reset and base styles */
    *, *::before, *::after {
      box-sizing: border-box;
    }

    html {
      overflow-x: hidden;
      font-size: 16px;
      color-scheme: light;
      -webkit-text-size-adjust: 100%;
      scroll-behavior: smooth;
    }

    /* Height of the fixed site header (StickyTopNav: .nav-content is 64px,
       56px at 480px and under). The body makes room for it below. */
    :root {
      --site-header-height: 64px;
    }

    @media (max-width: 480px) {
      :root {
        --site-header-height: 56px;
      }
    }

    body {
      margin: 0;
      padding: 0;
      /* This inline sheet comes after every stylesheet, so this is the one
         rule that keeps pages out from under the fixed header. */
      padding-top: var(--site-header-height);
      width: 100%;
      font-family: var(--font-sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif);
      line-height: 1.5;
      color: var(--ink-900, #0B1220);
      background: var(--bg-canvas, #F6F8FB);
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }

    /* Critical layout containers */
    main {
      display: block;
      min-height: 100vh;
    }

    /* Screen reader only content */
    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      border: 0;
    }

    /* Loading spinner critical styles */
    .app-loading {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 400px;
      gap: 1rem;
    }

    .loading-spinner {
      display: inline-block;
      width: 40px;
      height: 40px;
      border: 3px solid rgba(11, 31, 58, 0.1);
      border-radius: 50%;
      border-top-color: #15437D;
      animation: spin 1s ease-in-out infinite;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    /* Safe area support. The header grows by the top inset (StickyTopNav.css),
       so the body's room for it does too. */
    @supports (padding: env(safe-area-inset-top)) {
      body {
        padding-top: calc(var(--site-header-height) + env(safe-area-inset-top));
        padding-left: env(safe-area-inset-left);
        padding-right: env(safe-area-inset-right);
        padding-bottom: env(safe-area-inset-bottom);
      }
    }
  `;

  return (
    <style
      dangerouslySetInnerHTML={{ __html: criticalCSS }}
      data-critical="true"
    />
  );
};
