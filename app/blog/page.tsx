import { Metadata } from 'next';
import Link from 'next/link';
import { getAllPosts, getCategories, categoryLabel } from '@/lib/blog';
import { SafeSchema } from '../../components/SafeSchema';
import { buildPageMetadata, SITE_NAME, SITE_ORG_ID, SITE_URL } from '../../src/utils/pageMetadata';
import {
  ArrowRightIcon,
  CalendarIcon,
  ChevronRightIcon,
  ClockIcon,
  NewspaperIcon,
} from '../../src/components/Icons';
import './blog.css';

const BLOG_DESCRIPTION =
  'Engine-backed stadium shade guides and tips for finding shaded seats at MLB ballparks, avoiding summer sun, and staying cool at the game.';

export const metadata: Metadata = buildPageMetadata({
  title: 'Baseball Shade Blog | Stadium Tips & Guides | The Shadium',
  ogTitle: 'Baseball Shade Blog | The Shadium',
  description: BLOG_DESCRIPTION,
  path: '/blog',
  keywords: [
    'MLB shade blog',
    'baseball stadium tips',
    'shaded seats guide',
    'stadium sun protection',
    'baseball game comfort',
    'MLB stadium guides',
  ],
});

export default function BlogPage() {
  const posts = getAllPosts();
  const categories = getCategories();
  const showCategories = categories.length > 1;
  const blogUrl = `${SITE_URL}/blog`;

  const blogGraphSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Blog',
        '@id': `${blogUrl}#blog`,
        name: 'The Shadium Blog',
        description: BLOG_DESCRIPTION,
        url: blogUrl,
        inLanguage: 'en-US',
        publisher: {
          '@type': 'Organization',
          '@id': SITE_ORG_ID,
          name: SITE_NAME,
          url: SITE_URL,
        },
        blogPost: posts.map((post) => ({
          '@type': 'BlogPosting',
          headline: post.title,
          description: post.description,
          url: `${SITE_URL}/blog/${post.slug}`,
          datePublished: post.dateISO,
          dateModified: post.dateModifiedISO || post.dateISO,
          author: { '@id': SITE_ORG_ID },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${blogUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: blogUrl },
        ],
      },
    ],
  };

  return (
    <div className="blog-page">
      <SafeSchema schema={blogGraphSchema} />
      <div className="blog-container">
        <nav className="flex flex-wrap items-center gap-2 text-sm text-ink-600 mb-5" aria-label="Breadcrumb">
          <Link href="/" className="font-medium hover:text-brand-700 hover:underline">Home</Link>
          <ChevronRightIcon size={14} className="text-ink-500" />
          <span className="font-semibold text-ink-900">Blog</span>
        </nav>

        <section className="blog-hero">
          <span className="blog-hero-eyebrow">
            <NewspaperIcon size={14} />
            <span>Field Notes &amp; Ballpark Guides</span>
          </span>
          <h1>The Shadium Blog</h1>
          <p className="blog-hero-lead">
            Engine-checked ballpark shade guides and practical tips for finding shaded seats
            and staying comfortable at MLB games.
          </p>
        </section>

        <div className="blog-layout">
          <div className="blog-main">
            <section className="blog-posts">
              {posts.length === 0 ? (
                <div className="no-posts">
                  <p>No blog posts yet. Check back soon for stadium shade guides!</p>
                </div>
              ) : (
                posts.map((post) => (
                  <article key={post.slug} className="blog-card">
                    {post.image && (
                      <Link href={`/blog/${post.slug}`} className="blog-card-image">
                        <img src={post.image} alt={post.title} loading="lazy" />
                      </Link>
                    )}
                    <div className="blog-card-content">
                      <div className="blog-meta">
                        <span className="blog-category">{post.category.replace(/-/g, ' ')}</span>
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
                      <div className="blog-tags">
                        {post.tags.map((tag) => (
                          <span key={tag} className="blog-tag">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <Link href={`/blog/${post.slug}`} className="read-more">
                        <span>Read More</span>
                        <ArrowRightIcon size={15} />
                      </Link>
                    </div>
                  </article>
                ))
              )}
            </section>
          </div>

          <aside className="blog-sidebar">
            {showCategories ? (
              <div className="sidebar-widget">
                <h2>Categories</h2>
                <ul className="category-list">
                  <li>
                    <Link href="/blog">
                      <span>All Posts</span>
                      <ChevronRightIcon size={14} />
                    </Link>
                  </li>
                  {categories.map((category) => (
                    <li key={category}>
                      <Link href={`/blog/category/${category}`}>
                        <span>{categoryLabel(category)}</span>
                        <ChevronRightIcon size={14} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="sidebar-widget">
                <h2>Shade Resources</h2>
                <ul className="category-list">
                  <li>
                    <Link href="/guide/best-shaded-seats-mlb">
                      <span>All 30 MLB Parks Table</span>
                      <ChevronRightIcon size={14} />
                    </Link>
                  </li>
                  <li>
                    <Link href="/how-it-works">
                      <span>How We Calculate Shade</span>
                      <ChevronRightIcon size={14} />
                    </Link>
                  </li>
                  <li>
                    <Link href="/stadiums">
                      <span>Browse All Venues</span>
                      <ChevronRightIcon size={14} />
                    </Link>
                  </li>
                </ul>
              </div>
            )}

            <div className="sidebar-widget cta-widget">
              <h2>Find Your Shaded Seat</h2>
              <p>Pick your ballpark and game to see every section in sun or shade, inning by inning.</p>
              <Link href="/" className="cta-button">
                <span>Check Shade Now</span>
                <ArrowRightIcon size={15} />
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
