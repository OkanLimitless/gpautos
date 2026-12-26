import AppointmentForm from '../AppointmentForm'
import { business } from '@/lib/site-data'

export default function HomeContact() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="wrap contact-columns">
        <div>
          <h2 id="contact-title">Laat u terugbellen</h2>
          <p>
            Laat uw kenteken en nummer achter, dan bellen we u dezelfde dag terug. U maakt hiermee nog geen afspraak. Liever zelf bellen?
          </p>
          <a href={`tel:${business.phone}`} className="contact-number">06 155 30 641</a>
          <ul>
            <li><a href={business.whatsappUrl}>Stuur een WhatsApp-bericht</a></li>
            <li><a href={`mailto:${business.email}`}>{business.email}</a></li>
            <li>
              <a href={business.directionsUrl} target="_blank" rel="noopener noreferrer">
                {business.address.streetAddress}, {business.address.postalCode} {business.address.locality}
                <span className="sr-only"> (route, opent in een nieuw tabblad)</span>
              </a>
            </li>
            <li>Open op afspraak, op een moment dat u uitkomt</li>
          </ul>
        </div>
        <div id="afspraak" className="contact-form">
          <h3>Terugbelverzoek</h3>
          <AppointmentForm variant="home" formId={null} />
        </div>
      </div>
    </section>
  )
}
