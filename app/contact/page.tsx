import { Metadata } from 'next';
import Link from 'next/link';
import { SafeSchema } from '../../components/SafeSchema';
import {
  buildPageMetadata,
  SITE_NAME,
  SITE_ORG_ID,
  SITE_URL,
  SITE_WEBSITE_ID,
} from '../../src/utils/pageMetadata';
import {
  ArrowRightIcon,
  ChevronRightIcon,
  ClockIcon,
  HelpCircleIcon,
  InfoIcon,
  ShieldCheckIcon,
} from '../../src/components/Icons';

export const metadata: Metadata = buildPageMetadata({
  title: 'Contact Us | The Shadium',
  description:
    'Contact The Shadium team with questions, stadium shade corrections, partnerships, press inquiries, or privacy requests for MLB, NFL, and MiLB venues.',
  path: '/contact',
});

const PAGE_URL = `${SITE_URL}/contact`;

const contactPageJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: 'Contact The Shadium',
  description:
    'Contact The Shadium with questions, stadium shade corrections, partnerships, press inquiries, or privacy requests.',
  url: PAGE_URL,
  isPartOf: { '@id': SITE_WEBSITE_ID },
  mainEntity: {
    '@type': 'Organization',
    '@id': SITE_ORG_ID,
    name: SITE_NAME,
    url: SITE_URL,
    email: 'support@theshadium.com',
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        email: 'support@theshadium.com',
        availableLanguage: 'English',
      },
    ],
  },
};

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Contact', item: PAGE_URL },
  ],
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-canvas">
      <SafeSchema schema={contactPageJsonLd} />
      <SafeSchema schema={breadcrumbJsonLd} />
      <div className="max-w-[920px] mx-auto px-5 pt-6 pb-16">
        <nav className="flex flex-wrap items-center gap-2 text-sm text-ink-600 mb-5" aria-label="Breadcrumb">
          <Link href="/" className="font-medium hover:text-brand-700 hover:underline">Home</Link>
          <ChevronRightIcon size={14} className="text-ink-500" />
          <span className="font-semibold text-ink-900">Contact</span>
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
              <InfoIcon size={14} />
              <span>Support &amp; Inquiries</span>
            </span>
            <h1 className="font-display text-balance font-extrabold tracking-tight text-white text-[clamp(1.85rem,3.6vw,2.65rem)] leading-[1.12] mb-3">
              Contact Us
            </h1>
            <p className="text-base md:text-[1.0625rem] text-slate-100 leading-relaxed m-0">
              Have questions, stadium corrections, or feedback? Our team is dedicated to helping fans find accurate shade at every ballpark.
            </p>
          </div>
        </section>

        <section className="rounded-[14px] border border-slate-200 bg-white p-6 md:p-8 shadow-card mb-6">
          <h2 className="font-display text-xl font-bold text-brand-900 mt-0 mb-2">Get in Touch</h2>
          <p className="text-ink-700 max-w-prose mb-6">
            Have questions, suggestions, or feedback? We&apos;d love to hear from you!
            Our team is dedicated to helping fans find the perfect shaded seats.
          </p>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="rounded-[12px] border border-slate-200 bg-canvas p-5">
              <h3 className="font-display font-bold text-brand-900 text-base mt-0 mb-1.5">General Inquiries</h3>
              <p className="text-sm text-ink-600 m-0">
                <a href="mailto:info@theshadium.com" className="font-semibold text-brand-700 hover:text-brand-900 underline underline-offset-2">
                  info@theshadium.com
                </a>
              </p>
            </div>

            <div className="rounded-[12px] border border-slate-200 bg-canvas p-5">
              <h3 className="font-display font-bold text-brand-900 text-base mt-0 mb-1.5">Technical Support</h3>
              <p className="text-sm text-ink-600 m-0">
                <a href="mailto:support@theshadium.com" className="font-semibold text-brand-700 hover:text-brand-900 underline underline-offset-2">
                  support@theshadium.com
                </a>
              </p>
            </div>

            <div className="rounded-[12px] border border-slate-200 bg-canvas p-5">
              <h3 className="font-display font-bold text-brand-900 text-base mt-0 mb-1.5">Partnership Opportunities</h3>
              <p className="text-sm text-ink-600 m-0">
                <a href="mailto:partnerships@theshadium.com" className="font-semibold text-brand-700 hover:text-brand-900 underline underline-offset-2">
                  partnerships@theshadium.com
                </a>
              </p>
            </div>

            <div className="rounded-[12px] border border-slate-200 bg-canvas p-5">
              <h3 className="font-display font-bold text-brand-900 text-base mt-0 mb-1.5">Media &amp; Press</h3>
              <p className="text-sm text-ink-600 m-0">
                <a href="mailto:media@theshadium.com" className="font-semibold text-brand-700 hover:text-brand-900 underline underline-offset-2">
                  media@theshadium.com
                </a>
              </p>
            </div>

            <div className="rounded-[12px] border border-slate-200 bg-canvas p-5">
              <h3 className="font-display font-bold text-brand-900 text-base mt-0 mb-1.5">Legal Inquiries</h3>
              <p className="text-sm text-ink-600 m-0">
                <a href="mailto:legal@theshadium.com" className="font-semibold text-brand-700 hover:text-brand-900 underline underline-offset-2">
                  legal@theshadium.com
                </a>
              </p>
            </div>

            <div className="rounded-[12px] border border-brand-200 bg-brand-50 p-5">
              <h3 className="font-display font-bold text-brand-900 text-base mt-0 mb-1.5 flex items-center gap-2">
                <ShieldCheckIcon size={16} className="text-brand-700" />
                <span>Privacy Rights Requests</span>
              </h3>
              <p className="text-sm text-ink-700 mb-3">
                <a href="mailto:legal@theshadium.com" className="font-semibold text-brand-700 hover:text-brand-900 underline underline-offset-2">
                  legal@theshadium.com
                </a>
              </p>
              <Link
                href="/privacy-rights"
                className="inline-flex items-center gap-1.5 text-xs font-semibold bg-brand-700 text-white px-3 py-1.5 rounded-[8px] hover:bg-brand-800 transition-colors"
              >
                <span>Visit Privacy Rights Center</span>
                <ArrowRightIcon size={13} />
              </Link>
            </div>
          </div>
        </section>

        <div className="grid md:grid-cols-2 gap-5">
          <section className="rounded-[14px] border border-slate-200 bg-white p-6 shadow-card">
            <div className="inline-flex items-center justify-center w-9 h-9 rounded-[10px] bg-brand-50 text-brand-700 mb-3">
              <ClockIcon size={18} />
            </div>
            <h2 className="font-display text-lg font-bold text-brand-900 mt-0 mb-2">Response Times</h2>
            <p className="text-sm text-ink-700 leading-relaxed m-0">
              We typically respond to inquiries within 1–2 business days. For urgent technical issues,
              please include &ldquo;URGENT&rdquo; in your subject line.
            </p>
          </section>

          <section className="rounded-[14px] border border-slate-200 bg-white p-6 shadow-card">
            <div className="inline-flex items-center justify-center w-9 h-9 rounded-[10px] bg-sun-50 text-sun-700 mb-3">
              <HelpCircleIcon size={18} />
            </div>
            <h2 className="font-display text-lg font-bold text-brand-900 mt-0 mb-2">Quick Tip</h2>
            <p className="text-sm text-ink-700 leading-relaxed m-0">
              Before contacting support, check our{' '}
              <Link href="/faq" className="font-semibold text-brand-700 hover:text-brand-900 underline underline-offset-2">
                FAQs page
              </Link>{' '}
              for answers to common questions about using The Shadium to find shaded seats at your favorite ballpark.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
