/** @jest-environment jsdom */
import React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import CookieBannerModern from '../CookieBannerModern';

beforeEach(() => {
  localStorage.clear();
  document.cookie = 'cookie_consent=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
});

describe('CookieBannerModern dialog and checkbox accessibility', () => {
  it('renders an accessible modal dialog with labeled checkboxes, SVG icons (zero emojis), and closes on Escape', () => {
    const { container } = render(<CookieBannerModern />);
    act(() => {
      (window as unknown as { showCookiePreferences?: () => void }).showCookiePreferences?.();
    });

    const dialog = screen.getByRole('dialog', { name: 'Cookie Preferences' });
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(container.textContent).not.toMatch(/[🛡️🍪⚠️]/u);

    const perf = screen.getByRole('checkbox', { name: /Enable performance cookies/i });
    const func = screen.getByRole('checkbox', { name: /Enable functional cookies/i });
    expect(perf).not.toBeChecked();
    expect(func).not.toBeChecked();

    fireEvent.click(perf);
    expect(perf).toBeChecked();

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).toBeNull();
  });
});
