import { Metadata } from 'next';
import Link from 'next/link';
import { getAllPosts, getCategories, categoryLabel } from '@/lib/blog';
import { SafeSchema } from '../../components/SafeSchema';
import { buildPageMetadata, SITE_URL } from '../../src/utils/pageMetadata';
import './blog.css';

export const metadata: Metadata = buildPageMetadata({
  title: 'Baseball Shade Blog | Stadium Tips & Guides | The Shadium',
  ogTitle: 'Baseball Shade Blog | The Shadium',
  description:
    'Engine-backed stadium shade guides and tips for finding shaded seats at MLB ballparks, avoiding summer sun, and staying cool at the game.',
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

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
  ],
};

export default function BlogPage() {
  const posts = getAllPosts();
  const categories = getCategories();

  return (
    <div className="blog-page">
      <SafeSchema schema={breadcrumbJsonLd} />
      <div className="blog-container">
        <nav className="flex flex-wrap items-center gap-3 text-sm text-ink-700 mb-6" aria-label="Breadcrumb">
          <Link href="/" className="hover:underline">Home</Link>
          <span aria-hidden="true">/</span>
          <span>Blog</span>
        </nav>

        <div className="flex min-w-0 items-center justify-between py-4 mb-6">
          <div className="min-w-0">
            <h1 className="text-balance font-semibold text-ink-800 text-[clamp(1.75rem,2vw+1rem,2.5rem)] break-words">
              The Shadium Blog
            </h1>
            <p className="text-base text-ink-700 mt-2 max-w-prose">
              Engine-checked ballpark shade guides and practical tips for finding shaded seats
              and staying comfortable at MLB games.
            </p>
          </div>
        </div>

        <div className="blog-layout">
          <div className="blog-main">
            <section className="blog-posts">
              {posts.length === 0 ? (
                <div className="no-posts">
                  <p>No blog posts yet. Check back soon for stadium shade guides!</p>
                </div>
              ) : (
                posts.map((post) => (
                  <article key={post.slug} className="blog-card rounded-xl border bg-white shadow-sm hover:shadow-md transition-shadow overflow-hidden">
                    {post.image && (
                      <Link href={`/blog/${post.slug}`} className="blog-card-image">
                        <img src={post.image} alt={post.title} loading="lazy" />
                      </Link>
                    )}
                    <div className="blog-card-content p-4 md:p-5 stack">
                      <div className="blog-meta">
                        <span className="blog-category">{post.category}</span>
                        <span className="blog-date">{post.date}</span>
                        <span className="blog-reading-time">{post.readingTime}</span>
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
                        Read More →
                      </Link>
                    </div>
                  </article>
                ))
              )}
            </section>
          </div>

          <aside className="blog-sidebar">
            <div className="sidebar-widget rounded-xl border bg-white p-4 md:p-5 shadow-sm stack">
              <h3>Categories</h3>
              <ul className="category-list">
                <li>
                  <Link href="/blog">All Posts</Link>
                </li>
                {categories.map((category) => (
                  <li key={category}>
                    <Link href={`/blog/category/${category}`}>
                      {categoryLabel(category)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="sidebar-widget cta-widget rounded-xl border bg-blue-50 p-4 md:p-5 shadow-sm stack">
              <h3>Find Your Shaded Seat</h3>
              <p>Pick your ballpark and game to see every section in sun or shade, inning by inning.</p>
              <Link href="/" className="cta-button">
                Check Shade Now →
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
