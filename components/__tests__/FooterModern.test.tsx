/** @jest-environment jsdom */
import React from 'react';
import { render, screen } from '@testing-library/react';
import FooterModern from '../FooterModern';

describe('FooterModern landmark, heading hygiene, and hub links', () => {
  it('contains no heading tags, renders dark BrandLogo SVG + source SVGs with zero emojis, and links to core hubs', () => {
    const { container } = render(<FooterModern />);
    expect(container.querySelectorAll('h1, h2, h3, h4, h5, h6')).toHaveLength(0);
    expect(container.querySelector('footer')).toHaveClass('bg-[#0B1F3A]');
    // BrandLogo mark + 4 data-source SVG icons
    expect(container.querySelectorAll('svg').length).toBeGreaterThanOrEqual(5);
    expect(container.textContent).not.toMatch(/[⚾🏈🌤️☀️]/u);

    expect(screen.getByRole('link', { name: 'Full Shade Finder' })).toHaveAttribute('href', '/seats-shade-finder');
    expect(screen.getByRole('link', { name: 'MLB Ballparks' })).toHaveAttribute('href', '/league/mlb');
    expect(screen.getByRole('link', { name: 'NFL Stadiums' })).toHaveAttribute('href', '/league/nfl');
    expect(screen.getByRole('link', { name: 'MiLB Parks' })).toHaveAttribute('href', '/league/milb');
    expect(screen.getByRole('link', { name: 'Blog' })).toHaveAttribute('href', '/blog');
    expect(screen.getByRole('link', { name: 'Attributions' })).toHaveAttribute('href', '/attributions');
  });
});
