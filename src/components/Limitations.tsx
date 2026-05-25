interface Limitation {
  icon: string
  title: string
  text: string
}

const LIMITATIONS: Limitation[] = [
  {
    icon: '📅',
    title: 'Telemetry is 2023+ only',
    text: 'OpenF1 only covers 2023 onwards. Race results and standings go back to 1950 via Jolpica.',
  },
  {
    icon: '🖥️',
    title: 'Node.js only (v1)',
    text: "The filesystem cache uses Node's <code>fs/promises</code>. Browser support is planned for v2 with an isomorphic cache adapter.",
  },
  {
    icon: '⏱️',
    title: 'No live race data',
    text: 'This version targets historical and post-session data. A <code>f1.live.*</code> namespace with event-driven polling is on the v2 roadmap.',
  },
  {
    icon: '🐢',
    title: 'First telemetry fetch is slow',
    text: '~35,000 samples per driver race. Rate limiter queues everything safely. Second run: instant (filesystem cache hit).',
  },
]

export default function Limitations() {
  return (
    <section id="limits" className="page-section" aria-labelledby="limits-heading">
      <p className="section-eyebrow">/ 04 — Limitations</p>
      <h2 id="limits-heading" className="section-title">
        Honest about
        <br />
        the boundaries
      </h2>

      <div className="limits-grid">
        {LIMITATIONS.map((item) => (
          <article key={item.title} className="limit-card">
            <span className="limit-icon" aria-hidden="true">
              {item.icon}
            </span>
            <div>
              <p className="limit-title">{item.title}</p>
              <p
                className="limit-text"
                dangerouslySetInnerHTML={{ __html: item.text }}
              />
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
