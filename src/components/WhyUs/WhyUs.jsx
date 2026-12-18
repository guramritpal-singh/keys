import './WhyUs.css'
// Confirm the experience and security-clearance claims are true before publishing.
const reasons = [
  { title: 'Affordable & Transparent Rates', text: 'We explain the job and the price before we start, so you know what to expect.' },
  { title: 'Qualified & Security-Cleared Technicians', text: 'Trained, background-checked locksmiths you can trust at your door.' },
  { title: 'Excellent Customer Support', text: 'Call any time. We listen, give clear answers and keep you updated until you are back in.' },
  { title: '25 Years of Experience', text: 'A quarter century of solving lock and key problems at homes, businesses and on the road.' },
]

export default function WhyUs() {
  return (
    <section className="why">
      <div className="why-intro">
        <h2>What makes us different</h2>
        <p>Fair pricing, skilled people and real help when you need it, whether at home, at work or on the road.</p>
      </div>
      <div className="why-list">
        {reasons.map(({ title, text }) => (
          <article key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
