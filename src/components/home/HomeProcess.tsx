const STEPS = [
  ['U belt, appt of vult het formulier in', 'Geef uw kenteken door en vertel wat er speelt. Vraagt u of we terugbellen, dan doen we dat dezelfde dag.'],
  ['Wij kijken wat er nodig is', 'U hoort wat we vinden, wat nu moet gebeuren en wat nog kan wachten.'],
  ['U beslist, daarna gaan we aan het werk', 'We beginnen pas na overleg. Bij het ophalen nemen we met u door wat we hebben gedaan.'],
]

export default function HomeProcess() {
  return (
    <section id="werkwijze" className="process" aria-labelledby="werkwijze-title">
      <div className="wrap">
        <h2 id="werkwijze-title">Zo weet u waar u aan toe bent</h2>
        <ol>
          {STEPS.map(([title, text]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
