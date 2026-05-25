interface Feature {
  icon: string
  title: string
  desc: string
}

const FEATURES: Feature[] = [
  {
    icon: '⚡',
    title: 'Smart caching',
    desc: 'Historical data cached forever to disk. Current season cached 5 min. Never fetches the same historical data twice — even across restarts.',
  },
  {
    icon: '🔒',
    title: 'Rate limited',
    desc: "Built-in sliding-window rate limiter keeps calls under OpenF1's 3 req/s ceiling. You call the method; the library queues everything safely.",
  },
  {
    icon: '🔗',
    title: 'Session resolver',
    desc: 'Pass <code>season + round</code>. The library maps it to OpenF1\'s <code>session_key</code> automatically. You never deal with two APIs\' ID systems.',
  },
  {
    icon: '📄',
    title: 'Auto-pagination',
    desc: 'Jolpica caps responses at 100. <code>fetchAll()</code> loops transparently so you get the complete dataset in one call, every time.',
  },
  {
    icon: '🏷️',
    title: 'Full TypeScript',
    desc: 'Every method, parameter, and return type is strictly typed. Ships <code>.d.ts</code> declarations. Works in CJS and ESM projects.',
  },
  {
    icon: '📦',
    title: 'Zero dependencies',
    desc: 'Cache, rate limiter, HTTP client — all Node.js builtins. No supply chain risk. <code>npm install</code> and you\'re done.',
  },
]

interface PipeBox {
  label: string
  value: string
  accent?: boolean
}

const PIPELINE: (PipeBox | 'arrow')[] = [
  { label: 'your code', value: 'f1.telemetry\n.getCarData()' },
  'arrow',
  { label: 'cache check', value: 'filesystem\nhit / miss', accent: true },
  'arrow',
  { label: 'rate limiter', value: '3 req/s\nsliding window' },
  'arrow',
  { label: 'apis', value: 'Jolpica\n+ OpenF1' },
  'arrow',
  { label: 'normalizer', value: 'clean typed\nobjects', accent: true },
  'arrow',
  { label: 'returned', value: 'Race[]\nCarData[]…' },
]

export default function Features() {
  return (
    <section id="features" className="page-section" aria-labelledby="features-heading">
      <p className="section-eyebrow">/ 02 — Architecture</p>
      <h2 id="features-heading" className="section-title">
        Everything
        <br />
        handled for you
      </h2>

      {/* Feature grid */}
      <div className="feature-grid">
        {FEATURES.map((feature) => (
          <article key={feature.title} className="feature-cell">
            <div className="feature-icon" aria-hidden="true">
              {feature.icon}
            </div>
            <div className="feature-title">{feature.title}</div>
            <p
              className="feature-desc"
              // HTML is internal/static — safe to use here
              dangerouslySetInnerHTML={{ __html: feature.desc }}
            />
          </article>
        ))}
      </div>

      {/* Data pipeline diagram */}
      <div className="pipeline" role="img" aria-label="Data pipeline diagram">
        {PIPELINE.map((item, i) => {
          if (item === 'arrow') {
            return (
              <div key={`arrow-${i}`} className="pipe-arrow" aria-hidden="true">
                →
              </div>
            )
          }
          return (
            <div key={item.label} className={`pipe-box${item.accent ? ' accent' : ''}`}>
              <div className="pb-label">{item.label}</div>
              <div className="pb-val">
                {item.value.split('\n').map((line, j) => (
                  <span key={j}>
                    {line}
                    {j === 0 && <br />}
                  </span>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
