interface ApiRow {
  namespace: string
  namespaceVariant?: 'openf1'
  method: string
  returns: string
  source: 'Jolpica' | 'OpenF1'
  coverage: string
}

const API_ROWS: ApiRow[] = [
  {
    namespace: 'races',
    method: 'getSeason(season)',
    returns: 'Race[] — full calendar',
    source: 'Jolpica',
    coverage: '1950–present',
  },
  {
    namespace: 'races',
    method: 'getResults(season, round)',
    returns: 'RaceResult[] — full grid',
    source: 'Jolpica',
    coverage: '1950–present',
  },
  {
    namespace: 'drivers',
    method: 'getSeason(season)',
    returns: 'Driver[] — all drivers',
    source: 'Jolpica',
    coverage: '1950–present',
  },
  {
    namespace: 'drivers',
    method: 'getDriver(driverId)',
    returns: 'Driver — single record',
    source: 'Jolpica',
    coverage: '1950–present',
  },
  {
    namespace: 'standings',
    method: 'getDriverStandings(season)',
    returns: 'DriverStanding[]',
    source: 'Jolpica',
    coverage: '1950–present',
  },
  {
    namespace: 'standings',
    method: 'getConstructorStandings(season)',
    returns: 'ConstructorStanding[]',
    source: 'Jolpica',
    coverage: '1950–present',
  },
  {
    namespace: 'telemetry',
    namespaceVariant: 'openf1',
    method: 'getCarData(season, round, driver)',
    returns: 'CarData[] — speed/throttle/brake/RPM/gear/DRS',
    source: 'OpenF1',
    coverage: '2023–present',
  },
  {
    namespace: 'telemetry',
    namespaceVariant: 'openf1',
    method: 'getStints(season, round, driver?)',
    returns: 'Stint[] — compound, lap range',
    source: 'OpenF1',
    coverage: '2023–present',
  },
  {
    namespace: 'telemetry',
    namespaceVariant: 'openf1',
    method: 'getWeather(season, round)',
    returns: 'WeatherSample[] — temp/humidity/wind',
    source: 'OpenF1',
    coverage: '2023–present',
  },
]

export default function ApiReference() {
  return (
    <section id="api" className="page-section" aria-labelledby="api-heading">
      <p className="section-eyebrow">/ 03 — API Reference</p>
      <h2 id="api-heading" className="section-title">
        9 methods.
        <br />
        All of F1.
      </h2>

      <div style={{ overflowX: 'auto' }}>
        <table className="api-table">
          <thead>
            <tr>
              <th scope="col">Namespace</th>
              <th scope="col">Method</th>
              <th scope="col">Returns</th>
              <th scope="col">Source</th>
              <th scope="col">Coverage</th>
            </tr>
          </thead>
          <tbody>
            {API_ROWS.map((row, i) => (
              <tr key={i}>
                <td>
                  <span className={row.namespaceVariant === 'openf1' ? 'api-ns-openf1' : 'api-ns'}>
                    {row.namespace}
                  </span>
                </td>
                <td>
                  <code className="api-method">{row.method}</code>
                </td>
                <td className="api-desc">{row.returns}</td>
                <td>
                  <span
                    className={`source-badge ${
                      row.source === 'Jolpica' ? 'badge-jolpica' : 'badge-openf1'
                    }`}
                  >
                    {row.source}
                  </span>
                </td>
                <td className="api-desc">{row.coverage}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
