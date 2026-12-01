import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getAllPosts, getCategories, categoryLabel } from '@/lib/blog';
import { SafeSchema } from '../../../../components/SafeSchema';
import { buildPageMetadata, SITE_URL } from '../../../../src/utils/pageMetadata';
import {
  ArrowRightIcon,
  CalendarIcon,
  ChevronRightIcon,
  ClockIcon,
  NewspaperIcon,
} from '../../../../src/components/Icons';
import '../../blog.css';

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

// Only real categories get a page; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getCategories().map((category) => ({ category }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  const label = categoryLabel(category);
  const singleCategory = getCategories().length <= 1;

  return buildPageMetadata({
    title: `${label} | The Shadium Blog`,
    description: `${label} from The Shadium: where to find shade at MLB ballparks.`,
    path: `/blog/category/${category}`,
    robots: singleCategory ? { index: false, follow: true } : { index: true, follow: true },
  });
}

export default async function BlogCategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;
  const posts = getAllPosts().filter((post) => post.category === category);
  if (posts.length === 0) notFound();
  const label = categoryLabel(category);

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
      { '@type': 'ListItem', position: 3, name: label, item: `${SITE_URL}/blog/category/${category}` },
    ],
  };

  return (
    <div className="blog-page">
      <SafeSchema schema={breadcrumbJsonLd} />
      <div className="blog-container">
        <nav className="flex flex-wrap items-center gap-2 text-sm text-ink-600 mb-5" aria-label="Breadcrumb">
          <Link href="/" className="font-medium hover:text-brand-700 hover:underline">Home</Link>
          <ChevronRightIcon size={14} className="text-ink-500" />
          <Link href="/blog" className="font-medium hover:text-brand-700 hover:underline">Blog</Link>
          <ChevronRightIcon size={14} className="text-ink-500" />
          <span className="font-semibold text-ink-900">{label}</span>
        </nav>

        <section className="blog-hero">
          <span className="blog-hero-eyebrow">
            <NewspaperIcon size={14} />
            <span>Blog Category</span>
          </span>
          <h1>{label}</h1>
          <p className="blog-hero-lead">
            Engine-checked ballpark shade articles in {label}.
          </p>
        </section>

        <section className="blog-posts">
          {posts.map((post) => (
            <article key={post.slug} className="blog-card">
              <div className="blog-card-content">
                <div className="blog-meta">
                  <span className="blog-meta-item">
                    <CalendarIcon size={13} />
                    <span>{post.date}</span>
                  </span>
                  <span className="blog-meta-item">
                    <ClockIcon size={13} />
                    <span>{post.readingTime}</span>
                  </span>
                </div>
                <h2>
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>
                <p className="blog-excerpt">{post.excerpt}</p>
                <Link href={`/blog/${post.slug}`} className="read-more">
                  <span>Read More</span>
                  <ArrowRightIcon size={15} />
                </Link>
              </div>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
}
