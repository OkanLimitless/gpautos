import Layout from './Layout'
import { PageHero, CheckList, ServiceCards } from './LandingSections'
import FaqSection from './FaqSection'
import ContactSection from './ContactSection'
import TrustBar from './TrustBar'
import BrandsSection from './BrandsSection'
import { services, vagBrands, type FaqItem } from '@/lib/seo-data'
import { serializeJsonLd } from '@/lib/site-data'

export default function BrandLanding({
  slug,
  models,
  faqs,
  jsonLd,
}: {
  slug: string
  models: string[]
  faqs: FaqItem[]
  jsonLd: unknown
}) {
  const brand = vagBrands.find((b) => b.slug === slug)!
  return (
    <Layout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <PageHero
        title={`${brand.name} specialist in Lichtenvoorde`}
        description={`Van periodiek onderhoud tot die ene lastige storing. Bij GP Auto's krijgt uw ${brand.name} de aandacht van een onafhankelijke VAG-specialist. Met duidelijke uitleg en persoonlijk contact.`}
        image={slug === 'audi' ? '/images/werkplaats/monteur.webp' : '/images/werkplaats/interieurfilter.webp'}
        imageAlt={slug === 'audi' ? 'Monteur werkt aan een Audi' : 'Monteur controleert het interieurfilter'}
        breadcrumb={`${brand.name} specialist`}
      />
      <TrustBar />
      <section className="section detail-section">
        <div className="container detail-grid">
          <div>
            <h2>
              Wat we doen aan uw {brand.name}
            </h2>
            <p>{brand.description}</p>
          </div>
          <CheckList
            items={[
              `Onderhoud volgens het fabrieksschema van uw ${brand.name}, passend bij model en kilometerstand.`,
              'Merkspecifieke diagnose: verder kijken dan alleen een foutcode.',
              'Comfortfuncties coderen waar de uitvoering en hardware het toelaten.',
              'Eerst een helder advies. Daarna samen bepalen wat er gebeurt.',
            ]}
          />
        </div>
      </section>
      <section className="section model-section">
        <div className="container">
          <div className="section-intro">
            <h2 className="section-heading">Modellen die we onderhouden</h2>
            <p className="section-lead">
              Staat uw model er niet bij? Geef uw kenteken door, dan kijken we wat
              we voor u kunnen doen.
            </p>
          </div>
          <div className="model-list" aria-label={`${brand.name} modellen`}>
            {models.map((model) => (
              <span key={model}>{model}</span>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-intro">
            <div>
              <h2 className="section-heading">
                Diensten voor uw {brand.name}
              </h2>
            </div>
          </div>
          <ServiceCards items={services.filter((s) => s.slug !== 'apk-keuring')} />
        </div>
      </section>
      <FaqSection items={faqs} />
      <ContactSection />
      <BrandsSection />
    </Layout>
  )
}
