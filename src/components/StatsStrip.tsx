interface Stat {
  value: string
  unit?: string
  label: string
}

const STATS: Stat[] = [
  { value: '75', unit: '+', label: 'years of data' },
  { value: '0', label: 'runtime deps' },
  { value: '9', label: 'API methods' },
  { value: '3.7', unit: 'Hz', label: 'telemetry rate' },
]

export default function StatsStrip() {
  return (
    <div className="stats-strip" aria-label="Key statistics">
      {STATS.map((stat) => (
        <div key={stat.label} className="stat-item">
          <div className="stat-num">
            {stat.value}
            {stat.unit && <span className="unit">{stat.unit}</span>}
          </div>
          <div className="stat-label">{stat.label}</div>
        </div>
      ))}
    </div>
  )
}
