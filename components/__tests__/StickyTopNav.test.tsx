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
  it('renders visible desktop top-level hub links and zero h4 elements', () => {
    const { container } = render(<StickyTopNav />);
    expect(screen.getByRole('link', { name: 'Shade Finder' })).toHaveAttribute('href', '/seats-shade-finder');
    expect(screen.getByRole('link', { name: 'MLB' })).toHaveAttribute('href', '/league/mlb');
    expect(screen.getByRole('link', { name: 'NFL' })).toHaveAttribute('href', '/league/nfl');
    expect(screen.getByRole('link', { name: 'MiLB' })).toHaveAttribute('href', '/league/milb');
    expect(screen.getByRole('link', { name: 'All Stadiums' })).toHaveAttribute('href', '/stadiums');
    expect(screen.getByRole('link', { name: 'Guides' })).toHaveAttribute('href', '/guide');
    expect(container.querySelectorAll('h4')).toHaveLength(0);
  });

  it('keeps the closed drawer inert and hidden, and closes on Escape', () => {
    render(<StickyTopNav />);
    const drawer = document.getElementById('site-nav-drawer') as HTMLDivElement & { inert?: boolean };
    expect(drawer).toHaveAttribute('aria-hidden', 'true');
    expect(drawer.inert).toBe(true);

    const openBtn = screen.getByRole('button', { name: 'Open menu' });
    fireEvent.click(openBtn);
    expect(drawer).toHaveAttribute('aria-hidden', 'false');
    expect(drawer.inert).toBe(false);

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(drawer).toHaveAttribute('aria-hidden', 'true');
    expect(drawer.inert).toBe(true);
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
});
