/** @jest-environment jsdom */
import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import StickyTopNav from '../StickyTopNav';

const pushMock = jest.fn();

jest.mock('next/navigation', () => ({
  usePathname: () => '/',
  useRouter: () => ({ push: pushMock }),
}));

beforeEach(() => {
  pushMock.mockReset();
});

describe('StickyTopNav navigation, routing, and accessibility', () => {
  it('renders BrandLogo SVG mark, visible desktop top-level hub links, zero h4 elements, and zero UI emojis', () => {
    const { container } = render(<StickyTopNav />);
    const logoLink = container.querySelector('a.nav-logo');
    expect(logoLink).not.toBeNull();
    expect(logoLink?.querySelector('svg')).not.toBeNull();
    expect(logoLink?.textContent).toContain('The Shadium');

    expect(screen.getByRole('link', { name: 'Shade Finder' })).toHaveAttribute('href', '/seats-shade-finder');
    expect(screen.getByRole('link', { name: 'MLB' })).toHaveAttribute('href', '/league/mlb');
    expect(screen.getByRole('link', { name: 'NFL' })).toHaveAttribute('href', '/league/nfl');
    expect(screen.getByRole('link', { name: 'MiLB' })).toHaveAttribute('href', '/league/milb');
    expect(screen.getByRole('link', { name: 'All Stadiums' })).toHaveAttribute('href', '/stadiums');
    expect(screen.getByRole('link', { name: 'Guides' })).toHaveAttribute('href', '/guide');
    expect(container.querySelectorAll('h4')).toHaveLength(0);

    // Zero UI emojis anywhere in navigation header or drawer
    expect(container.textContent).not.toMatch(/[☀️⭐🔍🏠🎯📖📰⚙️❓⚾🏈🏟️📍]/u);
  });

  it('keeps the closed drawer inert and hidden, hides header menu toggle while open, and closes on Escape', () => {
    render(<StickyTopNav />);
    const drawer = document.getElementById('site-nav-drawer') as HTMLDivElement & { inert?: boolean };
    expect(drawer).toHaveAttribute('aria-hidden', 'true');
    expect(drawer.inert).toBe(true);

    const openBtn = screen.getByRole('button', { name: 'Open menu' });
    fireEvent.click(openBtn);
    expect(drawer).toHaveAttribute('aria-hidden', 'false');
    expect(drawer.inert).toBe(false);
    expect(openBtn).toHaveClass('is-hidden');

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(drawer).toHaveAttribute('aria-hidden', 'true');
    expect(drawer.inert).toBe(true);
    expect(openBtn).not.toHaveClass('is-hidden');
  });

  it('routes NFL and MiLB search results directly to /stadium/* with zero /venue/* links', async () => {
    render(<StickyTopNav />);
    const searchInput = screen.getByRole('combobox', { name: 'Search stadiums' });
    fireEvent.focus(searchInput);
    fireEvent.change(searchInput, { target: { value: 'MetLife' } });

    const option = await waitFor(() => screen.getAllByRole('option')[0]);
    expect(option.getAttribute('href')).toMatch(/^\/stadium\/metlife-stadium-/);
    expect(option.getAttribute('href')).not.toContain('/venue/');

    // Submitting form navigates via router.push to /stadium/*
    fireEvent.submit(searchInput.closest('form')!);
    expect(pushMock).toHaveBeenCalledWith(expect.stringMatching(/^\/stadium\/metlife-stadium-/));
  });

  it('gives each search landmark a unique aria-label and omits listbox when zero results match', async () => {
    render(<StickyTopNav />);
    const searchForms = document.querySelectorAll('form[role="search"]');
    expect(searchForms).toHaveLength(2);
    const labels = Array.from(searchForms).map((f) => f.getAttribute('aria-label'));
    expect(labels[0]).toBeTruthy();
    expect(labels[1]).toBeTruthy();
    expect(labels[0]).not.toBe(labels[1]);

    const searchInput = screen.getByRole('combobox', { name: 'Search stadiums' });
    fireEvent.focus(searchInput);
    fireEvent.change(searchInput, { target: { value: 'zzzzzzzzzz' } });

    await waitFor(() => {
      expect(screen.getByText(/No stadiums matching "zzzzzzzzzz"/)).toBeInTheDocument();
    });
    expect(document.getElementById('nav-search-listbox')).toBeNull();
    expect(screen.queryByRole('listbox')).toBeNull();
    expect(searchInput).toHaveAttribute('aria-expanded', 'false');
    expect(searchInput).not.toHaveAttribute('aria-controls');
  });

  it('ignores stale async search results if the query is cleared before venues finish loading', async () => {
    render(<StickyTopNav />);
    const searchInput = screen.getByRole('combobox', { name: 'Search stadiums' });
    fireEvent.change(searchInput, { target: { value: 'Yankee' } });
    fireEvent.change(searchInput, { target: { value: '' } });

    await waitFor(() => {
      expect(document.getElementById('nav-search-listbox')).toBeNull();
    });
    expect(searchInput).toHaveAttribute('aria-expanded', 'false');
  });
});
