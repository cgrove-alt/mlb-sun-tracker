import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  CheckIcon,
  ChevronRightIcon,
  ShieldCheckIcon,
} from '../../src/components/Icons';

export const metadata: Metadata = {
  title: 'Accessibility Statement | WCAG 2.1 AA Compliance | The Shadium',
  description:
    'The Shadium is built to WCAG 2.1 Level AA standards. Read our accessibility statement, supported browsers and assistive technologies, known issues, and how to report a problem.',
  alternates: {
    canonical: 'https://theshadium.com/accessibility',
  },
  openGraph: {
    title: 'Accessibility Statement | The Shadium',
    description:
      'WCAG 2.1 AA compliance, supported assistive technology, and accessibility feedback contacts.',
    url: 'https://theshadium.com/accessibility',
    type: 'website',
  },
};

const TOC_ITEMS = [
  { href: '#commitment', label: 'Our Commitment' },
  { href: '#standards', label: 'Accessibility Standards' },
  { href: '#features', label: 'Accessibility Features' },
  { href: '#compatibility', label: 'Browser Compatibility' },
  { href: '#known-issues', label: 'Known Issues' },
  { href: '#feedback', label: 'Feedback & Contact' },
  { href: '#alternatives', label: 'Alternative Formats' },
];

export default function AccessibilityPage() {
  return (
    <div className="min-h-screen bg-canvas">
      <div className="max-w-[900px] mx-auto px-5 pt-6 pb-16">
        <nav className="flex flex-wrap items-center gap-2 text-sm text-ink-600 mb-5" aria-label="Breadcrumb">
          <Link href="/" className="font-medium hover:text-brand-700 hover:underline">Home</Link>
          <ChevronRightIcon size={14} className="text-ink-500" />
          <span className="font-semibold text-ink-900">Accessibility</span>
        </nav>

        <section
          className="relative overflow-hidden rounded-[20px] px-6 py-9 md:px-10 md:py-11 mb-8 text-white shadow-elevated"
          style={{
            background:
              'radial-gradient(ellipse 68% 85% at 88% -8%, rgba(245, 158, 11, 0.2), transparent 62%), linear-gradient(135deg, #0b1f3a 0%, #102f57 52%, #15437d 100%)',
          }}
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase bg-white/15 border border-white/20 text-amber-100 mb-4">
              <ShieldCheckIcon size={14} />
              <span>WCAG 2.1 Level AA Compliance</span>
            </span>
            <h1 className="font-display text-balance font-extrabold tracking-tight text-white text-[clamp(1.85rem,3.6vw,2.65rem)] leading-[1.12] mb-2.5">
              Accessibility Statement
            </h1>
            <p className="text-sm text-slate-200 m-0">Last Updated: August 2025</p>
          </div>
        </section>

        <article className="guide-prose bg-white rounded-[14px] border border-slate-200 p-6 md:p-8 shadow-card">
          <div className="faq-toc">
            <h2>Quick Navigation</h2>
            <ul>
              {TOC_ITEMS.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <section id="commitment">
            <h2>1. Our Commitment to Accessibility</h2>
            <p>
              The Shadium is committed to ensuring digital accessibility for people with
              disabilities. We are continually improving the user experience for everyone
              and applying the relevant accessibility standards.
            </p>
            <p>
              We believe that all users, regardless of ability, should have equal access
              to information about stadium seating and sun exposure. Our goal is to provide
              an inclusive experience that allows everyone to find the perfect seats for
              their needs.
            </p>
          </section>

          <section id="standards">
            <h2>2. Accessibility Standards</h2>
            <p>
              The Shadium strives to conform to the Web Content Accessibility Guidelines
              (WCAG) 2.1 Level AA standards. These guidelines explain how to make web
              content more accessible for people with disabilities and more user-friendly
              for everyone.
            </p>

            <h3>Conformance Status</h3>
            <p>We aim to meet WCAG 2.1 Level AA standards, which means our website should be:</p>
            <ul>
              <li><strong>Perceivable:</strong> Information and UI components are presentable in ways users can perceive</li>
              <li><strong>Operable:</strong> UI components and navigation are operable via keyboard and other methods</li>
              <li><strong>Understandable:</strong> Information and UI operation are understandable</li>
              <li><strong>Robust:</strong> Content is robust enough for interpretation by assistive technologies</li>
            </ul>
          </section>

          <section id="features">
            <h2>3. Accessibility Features</h2>
            <p>The Shadium includes the following accessibility features to improve your experience:</p>

            <h3>Navigation &amp; Structure</h3>
            <ul>
              <li>Consistent navigation throughout the website</li>
              <li>Semantic HTML5 markup for proper document structure</li>
              <li>Descriptive page titles and headings</li>
              <li className="flex items-center gap-1.5 list-none -ml-5">
                <CheckIcon size={15} className="text-emerald-700 shrink-0" />
                <span>Skip navigation links for keyboard users</span>
              </li>
              <li>Breadcrumb navigation across stadium, guide, and hub routes</li>
            </ul>

            <h3>Visual Design</h3>
            <ul>
              <li className="flex items-center gap-1.5 list-none -ml-5">
                <CheckIcon size={15} className="text-emerald-700 shrink-0" />
                <span>Sufficient color contrast ratios (minimum 4.5:1 for normal text)</span>
              </li>
              <li>Text is resizable up to 200% without loss of functionality</li>
              <li className="flex items-center gap-1.5 list-none -ml-5">
                <CheckIcon size={15} className="text-emerald-700 shrink-0" />
                <span>Enhanced focus indicators for keyboard navigation</span>
              </li>
              <li>Colorblind-safe shade visualization palette that pairs color with clear text labels</li>
              <li>Responsive design for various screen sizes and orientations</li>
            </ul>

            <h3>Interactive Elements</h3>
            <ul>
              <li>All functionality available via keyboard</li>
              <li>Form labels and instructions clearly associated with inputs</li>
              <li>Error messages that clearly identify issues</li>
              <li>Buttons and links with descriptive text</li>
              <li className="flex items-center gap-1.5 list-none -ml-5">
                <CheckIcon size={15} className="text-emerald-700 shrink-0" />
                <span>ARIA labels for all interactive elements</span>
              </li>
            </ul>

            <h3>Content</h3>
            <ul>
              <li>Alternative text for informative images</li>
              <li>Captions and transcripts for video content (where applicable)</li>
              <li>Clear and simple language where possible</li>
              <li>Tables with proper headers and scopes</li>
              <li>Lists properly marked up for screen readers</li>
            </ul>

            <h3>Stadium Shade Information</h3>
            <ul>
              <li className="flex items-center gap-1.5 list-none -ml-5">
                <CheckIcon size={15} className="text-emerald-700 shrink-0" />
                <span>Shade results and status changes announced to screen readers</span>
              </li>
              <li>Colorblind-safe shade visualization palette</li>
              <li>Text descriptions of sun exposure levels</li>
              <li>Keyboard-navigable stadium maps</li>
              <li>Alternative data table views for complex visualizations</li>
            </ul>
          </section>

          <section id="compatibility">
            <h2>4. Browser and Assistive Technology Compatibility</h2>
            <p>The Shadium is designed to be compatible with the following assistive technologies:</p>

            <h3>Screen Readers</h3>
            <ul>
              <li>NVDA (Windows)</li>
              <li>JAWS (Windows)</li>
              <li>VoiceOver (macOS and iOS)</li>
              <li>TalkBack (Android)</li>
            </ul>

            <h3>Browsers</h3>
            <p>We support the current and previous major version of:</p>
            <ul>
              <li>Chrome</li>
              <li>Firefox</li>
              <li>Safari</li>
              <li>Edge</li>
            </ul>

            <h3>Mobile Devices</h3>
            <p>Our website is fully responsive and tested on:</p>
            <ul>
              <li>iOS devices (iPhone and iPad)</li>
              <li>Android devices (phones and tablets)</li>
            </ul>
          </section>

          <section>
            <h2>5. Recent Accessibility Improvements</h2>
            <p>We&apos;ve recently implemented several accessibility enhancements:</p>
            <ul>
              <li><strong>Skip Navigation Links:</strong> Added skip to main content, navigation, and footer links</li>
              <li><strong>Screen Reader Support:</strong> Shade results announced with descriptive context</li>
              <li><strong>Enhanced Color Contrast:</strong> All text meets WCAG AA/AAA contrast ratios</li>
              <li><strong>Improved Focus Indicators:</strong> Clear visible outline with offset for all interactive elements</li>
              <li><strong>ARIA Labels:</strong> All buttons and navigation elements properly labeled</li>
            </ul>
          </section>

          <section id="known-issues">
            <h2>6. Known Accessibility Issues &amp; Roadmap</h2>
            <p>We are actively working to address the following known issues:</p>
            <ul>
              <li>Some third-party embedded content may not be fully accessible</li>
              <li>Complex stadium visualizations continue to receive expanded text summaries</li>
              <li>Additional keyboard shortcuts for common actions</li>
            </ul>
            <p>
              We are committed to resolving these issues and continuously improving
              accessibility across our platform.
            </p>
          </section>

          <section id="feedback">
            <h2>7. Feedback and Contact Information</h2>
            <p>
              We welcome your feedback on the accessibility of The Shadium. Please let us
              know if you encounter accessibility barriers:
            </p>

            <div className="rounded-[12px] border border-brand-200 bg-brand-50 p-5 my-4">
              <h3 className="mt-0 mb-2 text-brand-900">Accessibility Feedback</h3>
              <p className="mb-1">
                Email:{' '}
                <a href="mailto:support@theshadium.com" className="font-semibold text-brand-700 underline underline-offset-2">
                  support@theshadium.com
                </a>
              </p>
              <p className="mb-0">Subject Line: Accessibility Feedback</p>
            </div>

            <p>
              We try to respond to accessibility feedback within 2 business days, and
              to resolve identified issues within 10 business days.
            </p>

            <h3>When Contacting Us</h3>
            <p>Please provide the following information to help us address your concern:</p>
            <ul>
              <li>The web page URL where you experienced the issue</li>
              <li>A description of the problem you encountered</li>
              <li>The assistive technology you were using (if applicable)</li>
              <li>Your browser and operating system</li>
              <li>Your contact information if you&apos;d like a response</li>
            </ul>
          </section>

          <section id="alternatives">
            <h2>8. Alternative Formats</h2>
            <p>
              If you need information from The Shadium in an alternative format, please
              contact us and we will make every effort to provide it to you:
            </p>
            <ul>
              <li>Large print versions of key information</li>
              <li>Audio descriptions of stadium layouts</li>
              <li>Simplified text versions of complex content</li>
              <li>Data in spreadsheet format for screen reader users</li>
            </ul>
            <p>
              Alternative format requests can be made through our accessibility email listed above.
            </p>
          </section>

          <section>
            <h2>9. Enforcement and Legal</h2>
            <p>
              The Shadium is committed to accessibility as a matter of corporate
              responsibility and legal compliance. We follow:
            </p>
            <ul>
              <li>Americans with Disabilities Act (ADA)</li>
              <li>Section 508 of the Rehabilitation Act</li>
              <li>California Unruh Civil Rights Act</li>
              <li>European Accessibility Act (for EU users)</li>
            </ul>
          </section>

          <section>
            <h2>10. Third-Party Content</h2>
            <p>
              While we strive to ensure all content on The Shadium is accessible, we
              cannot guarantee the accessibility of third-party content including:
            </p>
            <ul>
              <li>External links to stadium or team websites</li>
              <li>Third-party ticketing platforms</li>
              <li>Embedded social media content</li>
              <li>External weather service data</li>
            </ul>
            <p>
              We encourage users to contact us if third-party content creates barriers
              to accessing our services.
            </p>
          </section>

          <section>
            <h2>11. Continuous Improvement</h2>
            <p>Accessibility is an ongoing effort at The Shadium. We regularly:</p>
            <ul>
              <li>Conduct automated and manual accessibility audits</li>
              <li>Train our team on accessibility best practices</li>
              <li>Test with assistive technologies</li>
              <li>Monitor and address accessibility feedback</li>
            </ul>
          </section>

          <div className="rounded-[12px] border border-brand-200 bg-brand-50 p-5 mt-8 text-center">
            <p className="mb-0 font-semibold text-brand-900">
              Thank you for using The Shadium. We are committed to providing an accessible
              experience for all users and appreciate your feedback as we continue to improve.
            </p>
          </div>
        </article>
      </div>
    </div>
  );
}
