import InstallBar from './InstallBar'

export default function Hero() {
  return (
    <section className="hero" aria-label="Hero">
      {/* Background telemetry ticker — decorative only */}
      <div className="lap-ticker" aria-hidden="true">
        <div className="ticker-row">speed: 342 km/h</div>
        <div className="ticker-row">throttle: 98%</div>
        <div className="ticker-row">gear: 8</div>
        <div className="ticker-row">drs: active</div>
        <div className="ticker-row">lap: 23/57</div>
      </div>

      <p className="hero-eyebrow">TypeScript SDK</p>

      <h1 className="hero-title">
        f1<span className="accent">.</span>js
      </h1>

      <p className="hero-subtitle-line">Formula 1 data for Node.js developers</p>

      <p className="hero-desc">
        Full race results, standings, and live telemetry — 1950 to present.
        <br />
        Zero config. Zero dependencies. Typed, cached, rate-limited.
      </p>

      <InstallBar />

      <div className="hero-actions">
        <a href="#api" className="btn-primary">
          Explore API →
        </a>
        <a
          href="https://www.npmjs.com/package/@paraspatankar/f1js"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-ghost"
        >
          View on npm ↗
        </a>
      </div>
    </section>
  )
}
