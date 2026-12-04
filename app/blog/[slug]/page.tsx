import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPostBySlug, getAllPosts, getCategories, getRelatedPosts } from '@/lib/blog';
import { findVenueForPost } from '@/src/utils/venueForPost';
import { getPhysicalStadiumNodeId } from '@/src/data/stadiumWikipedia';
import { SafeSchema } from '../../../components/SafeSchema';
import {
  buildPageMetadata,
  SITE_NAME,
  SITE_ORG_ID,
  SITE_URL,
} from '../../../src/utils/pageMetadata';
import {
  ArrowRightIcon,
  ChevronRightIcon,
  MapPinIcon,
} from '../../../src/components/Icons';
import { renderMarkdownWithToc } from './renderMarkdown';
import '../blog-post.css';

// Only published posts have pages; a draft's URL 301-redirects (next.config.js).
export const dynamicParams = false;

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: 'Post Not Found | The Shadium Blog',
      robots: { index: false, follow: false },
    };
  }

  return buildPageMetadata({
    title: `${post.title} | ${SITE_NAME}`,
    ogTitle: post.title,
    description: post.description,
    path: `/blog/${slug}`,
    ogType: 'article',
    hasSegmentOgImage: true,
    keywords: post.tags,
    authors: [{ name: post.author, url: post.authorUrl }],
    publishedTime: post.dateISO,
    modifiedTime: post.dateModifiedISO || post.dateISO,
  });
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedPosts(slug);
  const matchedVenue = findVenueForPost(post);
  const showCategoryLink = getCategories().length > 1;
  const { html: htmlContent, toc } = await renderMarkdownWithToc(post.content);

  const postUrl = `${SITE_URL}/blog/${slug}`;
  const postImage = post.image
    ? post.image.startsWith('http')
      ? post.image
      : `${SITE_URL}${post.image}`
    : `${postUrl}/opengraph-image`;

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
      { '@type': 'ListItem', position: 3, name: post.title, item: postUrl },
    ],
  };

  const isOrgAuthor =
    !post.author || post.author === SITE_NAME || post.author === `${SITE_NAME} Team`;

  const authorNode = isOrgAuthor
    ? {
        '@type': 'Organization',
        '@id': SITE_ORG_ID,
        name: SITE_NAME,
        url: post.authorUrl,
      }
    : {
        '@type': 'Person',
        name: post.author,
        url: post.authorUrl,
        worksFor: { '@id': SITE_ORG_ID },
      };

  const blogPostingJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    image: [postImage],
    datePublished: post.dateISO,
    dateModified: post.dateModifiedISO || post.dateISO,
    author: authorNode,
    publisher: {
      '@type': 'Organization',
      '@id': SITE_ORG_ID,
      name: SITE_NAME,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/logo512.png`,
        width: 512,
        height: 512,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': postUrl,
    },
    ...(matchedVenue
      ? {
          about: {
            '@type': 'StadiumOrArena',
            '@id': getPhysicalStadiumNodeId(matchedVenue.id),
            name: matchedVenue.name,
          },
        }
      : {}),
    url: postUrl,
    keywords: post.tags.join(', '),
    articleSection: post.category,
  };

  return (
    <div className="blog-post-page">
      <SafeSchema schema={blogPostingJsonLd} />
      <SafeSchema schema={breadcrumbJsonLd} />
      <article className="blog-post">
        <div className="post-container">
          <nav className="flex flex-wrap items-center gap-2 text-sm text-ink-600 mb-5" aria-label="Breadcrumb">
            <Link href="/" className="font-medium hover:text-brand-700 hover:underline">Home</Link>
            <ChevronRightIcon size={14} className="text-ink-500" />
            <Link href="/blog" className="font-medium hover:text-brand-700 hover:underline">Blog</Link>
            <ChevronRightIcon size={14} className="text-ink-500" />
            <span className="font-semibold text-ink-900">{post.title}</span>
          </nav>

          <header className="post-header">
            <div className="post-meta">
              {showCategoryLink ? (
                <Link href={`/blog/category/${post.category}`} className="post-category">
                  {post.category.replace(/-/g, ' ')}
                </Link>
              ) : (
                <span className="post-category">
                  {post.category.replace(/-/g, ' ')}
                </span>
              )}
              <span className="post-date">{post.date}</span>
              {post.dateModified && (
                <span className="post-updated">Updated {post.dateModified}</span>
              )}
              <span className="post-reading-time">{post.readingTime}</span>
            </div>

            <h1>{post.title}</h1>

            <p className="post-description">{post.description}</p>

            <div className="post-author">
              By{' '}
              <Link
                href={
                  post.authorUrl.startsWith(SITE_URL)
                    ? post.authorUrl.slice(SITE_URL.length) || '/about'
                    : post.authorUrl
                }
                className="text-brand-700 hover:text-brand-900 hover:underline underline-offset-2"
              >
                <strong>{post.author}</strong>
              </Link>
            </div>
          </header>

          {post.image && (
            <div className="post-image">
              <img src={post.image} alt={post.title} />
            </div>
          )}

          {matchedVenue && (
            <aside className="stadium-guide-callout">
              <span className="stadium-guide-callout-icon">
                <MapPinIcon size={16} />
              </span>
              <div>
                <strong>Going to a game?</strong> Pick it on our{' '}
                <Link href={`/stadium/${matchedVenue.id}`}>
                  {matchedVenue.name} page
                </Link>{' '}
                to see the shade in every section, inning by inning.
              </div>
            </aside>
          )}

          <div className="post-layout">
            <aside className="post-sidebar">
              <div className="toc-widget">
                <h2>Table of Contents</h2>
                <nav className="toc" aria-label="Table of contents">
                  {toc.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className={`toc-item toc-level-${item.level}`}
                    >
                      {item.text}
                    </a>
                  ))}
                </nav>
              </div>

              <div className="share-widget">
                <h2>Share This Post</h2>
                <div className="share-buttons">
                  <a
                    href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(postUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="share-button twitter"
                    aria-label="Share on Twitter"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                    </svg>
                    <span>Twitter</span>
                  </a>
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(postUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="share-button facebook"
                    aria-label="Share on Facebook"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                    <span>Facebook</span>
                  </a>
                </div>
              </div>
            </aside>

            <div className="post-content" dangerouslySetInnerHTML={{ __html: htmlContent }} />
          </div>

          <div className="post-tags">
            {post.tags.map((tag) => (
              <span key={tag} className="post-tag">
                #{tag}
              </span>
            ))}
          </div>

          <section className="related-posts">
            <h2>Related Posts</h2>
            <div className="related-posts-grid">
              {relatedPosts.length > 0 ? (
                relatedPosts.map((relatedPost) => (
                  <article key={relatedPost.slug} className="related-post-card">
                    {relatedPost.image && (
                      <Link href={`/blog/${relatedPost.slug}`} className="related-post-image">
                        <img src={relatedPost.image} alt={relatedPost.title} loading="lazy" decoding="async" />
                      </Link>
                    )}
                    <div className="related-post-content">
                      <h3>
                        <Link href={`/blog/${relatedPost.slug}`}>
                          {relatedPost.title}
                        </Link>
                      </h3>
                      <p>{relatedPost.excerpt || relatedPost.description}</p>
                      <Link href={`/blog/${relatedPost.slug}`} className="read-more">
                        <span>Read More</span>
                        <ArrowRightIcon size={15} />
                      </Link>
                    </div>
                  </article>
                ))
              ) : (
                <p className="no-related-posts">No related posts yet. Check back soon!</p>
              )}
            </div>
          </section>

          <div className="post-cta">
            <h2>Find Your Perfect Shaded Seat</h2>
            <p>Ready to put these tips into action? Use The Shadium to see which sections are in the shade for your game, inning by inning.</p>
            <Link href="/" className="cta-button">
              <span>Check Shade Coverage Now</span>
              <ArrowRightIcon size={16} />
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}
