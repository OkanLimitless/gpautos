import { business } from '@/lib/site-data'

/* Only the blockquote is a literal quote. The paragraph sums up what customers write on Google. */
export default function HomeReviews() {
  return (
    <section id="reviews" className="reviews" aria-labelledby="reviews-title">
      <div className="wrap">
        <h2 id="reviews-title" className="sr-only">Wat klanten over ons zeggen</h2>
        <blockquote>
          <p>“Professioneel werk, vriendelijk personeel en heerlijke koffie.”</p>
          <footer>Mert, via Google</footer>
        </blockquote>
        <div className="reviews-foot">
          <p className="reviews-score">
            <strong>{business.googleRating.toFixed(1).replace('.', ',')}</strong>
            <span>uit {business.googleReviewCount} reviews<br />op Google</span>
          </p>
          <div>
            <p>
              Klanten noemen vooral de eerlijke uitleg, de nette prijzen en dat we tijd maken als er onverwacht iets is. Eén klant kreeg de auto na de beurt zelfs gestofzuigd terug.
            </p>
            <a href={business.googleBusinessProfileUrl} target="_blank" rel="noopener noreferrer">
              Lees alle reviews op Google<span className="sr-only"> (opent in een nieuw tabblad)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
