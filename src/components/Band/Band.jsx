import './Band.css'

/** Two-column section: heading and intro on the left, children on the right. */
export default function Band({ id, title, intro, children }) {
  return (
    <section id={id} className="band">
      <div>
        <h2>{title}</h2>
        {intro && <p>{intro}</p>}
      </div>
      {children}
    </section>
  )
}
