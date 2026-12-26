import Link from 'next/link'
import Layout from '@/components/Layout'
import { PageHero, ServiceCards } from '@/components/LandingSections'
import { blogPosts } from '@/lib/blog-data'
import { services } from '@/lib/seo-data'
import {
  business,
  graphStructuredData,
  serializeJsonLd,
  site,
  webpageStructuredData,
} from '@/lib/site-data'

export const metadata = {
  title: "Kennisbank | GP Auto's Lichtenvoorde",
  description:
    'Praktische artikelen over onderhoud en storingen voor automobilisten in Lichtenvoorde en de Achterhoek.',
  keywords: [
    'garage Lichtenvoorde',
    'auto onderhoud Achterhoek',
    'autogarage nabij Lichtenvoorde',
  ],
  alternates: {
    canonical: '/kennisbank',
  },
}

export default function KnowledgeBasePage() {
  const featuredServices = services.slice(0, 3)
  const jsonLd = graphStructuredData([
    webpageStructuredData(
      '/kennisbank',
      "Kennisbank | GP Auto's Lichtenvoorde",
      'Praktische artikelen over onderhoud en storingen voor automobilisten in Lichtenvoorde en de Achterhoek.'
    ),
    {
      '@type': 'CollectionPage',
      '@id': `${site.url}/kennisbank#collection`,
      name: "Kennisbank GP Auto's",
      url: `${site.url}/kennisbank`,
      hasPart: blogPosts.map((post) => ({
        '@type': 'Article',
        headline: post.title,
        url: `${site.url}/kennisbank/${post.slug}`,
        dateModified: post.updatedAt,
      })),
    },
  ])

  return (
    <Layout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <PageHero
        title="Uitleg over onderhoud en storingen"
        description="Praktische uitleg over onderhoud en storingen. Zodat u weet waar u op kunt letten en met een duidelijk verhaal naar de garage gaat."
        image="/images/werkplaats/interieurfilter.webp"
        imageAlt="Monteur controleert het interieurfilter van een Volkswagen"
        breadcrumb="Kennisbank"
      />
      <section className="section detail-section">
        <div className="container">
          <div className="knowledge-grid">
            {blogPosts.map((post) => (
              <article key={post.slug} className="knowledge-card">
                <h2>
                  <Link href={`/kennisbank/${post.slug}`}>{post.title}</Link>
                </h2>
                <p>{post.excerpt}</p>
                <p className="knowledge-time">{post.readingTime}</p>
                <Link href={`/kennisbank/${post.slug}`} className="text-link">
                  Lees het artikel
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section bg-[var(--bg-alt)]">
        <div className="container">
          <div className="section-intro">
            <div>
              <h2 className="section-heading">Onze diensten</h2>
            </div>
          </div>
          <ServiceCards items={featuredServices} />
        </div>
      </section>
    </Layout>
  )
}
