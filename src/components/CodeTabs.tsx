'use client'

import { useState } from 'react'

type TabId = 'tab-results' | 'tab-telemetry' | 'tab-utils'

interface Tab {
  id: TabId
  label: string
}

const TABS: Tab[] = [
  { id: 'tab-results', label: 'race results' },
  { id: 'tab-telemetry', label: 'telemetry' },
  { id: 'tab-utils', label: 'utilities' },
]

export default function CodeTabs() {
  const [activeTab, setActiveTab] = useState<TabId>('tab-results')

  return (
    <div className="full-code-card">
      <div className="full-code-tabs" role="tablist" aria-label="Code examples">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            role="tab"
            aria-selected={activeTab === tab.id}
            aria-controls={tab.id}
            className={`code-tab${activeTab === tab.id ? ' active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Race Results */}
      <div
        id="tab-results"
        role="tabpanel"
        className={`code-pane${activeTab === 'tab-results' ? ' active' : ''}`}
      >
        <pre>
          <span className="tok-kw">import</span>{' '}
          {'{ f1 }'}{' '}
          <span className="tok-kw">from</span>{' '}
          <span className="tok-str">{`'@paraspatankar/f1js'`}</span>
          {'\n\n'}
          <span className="tok-cmt">{'// Get every race result from the 2024 Bahrain GP'}</span>
          {'\n'}
          <span className="tok-kw">const</span>
          {' results = '}
          <span className="tok-kw">await</span>
          {' f1.races.'}
          <span className="tok-fn">getResults</span>
          {'('}
          <span className="tok-num">2024</span>
          {', '}
          <span className="tok-num">1</span>
          {')'}
          {'\n'}
          <span className="tok-cmt">{'// → Race[], fully typed. Cached forever (historical data).'}</span>
          {'\n\n'}
          <span className="tok-cmt">{'// Who won?'}</span>
          {'\n'}
          <span className="tok-kw">const</span>
          {' winner = results.'}
          <span className="tok-fn">find</span>
          {'(r '}
          <span className="tok-op">=&gt;</span>
          {' r.position '}
          <span className="tok-op">===</span>
          {' '}
          <span className="tok-num">1</span>
          {')'}
          {'\n'}
          {'console.'}
          <span className="tok-fn">log</span>
          {'(winner?.driverId)  '}
          <span className="tok-cmt">{'// → "verstappen"'}</span>
          {'\n\n'}
          <span className="tok-cmt">{'// Full season schedule'}</span>
          {'\n'}
          <span className="tok-kw">const</span>
          {' races = '}
          <span className="tok-kw">await</span>
          {' f1.races.'}
          <span className="tok-fn">getSeason</span>
          {'('}
          <span className="tok-num">2023</span>
          {')'}
          {'\n'}
          {'console.'}
          <span className="tok-fn">log</span>
          {'(races.length)       '}
          <span className="tok-cmt">{'// → 22'}</span>
        </pre>
      </div>

      {/* Telemetry */}
      <div
        id="tab-telemetry"
        role="tabpanel"
        className={`code-pane${activeTab === 'tab-telemetry' ? ' active' : ''}`}
      >
        <pre>
          <span className="tok-kw">import</span>
          {' { f1 } '}
          <span className="tok-kw">from</span>
          {' '}
          <span className="tok-str">{`'@paraspatankar/f1js'`}</span>
          {'\n\n'}
          <span className="tok-cmt">{"// Verstappen's full telemetry trace — Bahrain 2024"}</span>
          {'\n'}
          <span className="tok-cmt">{'// session_key resolved automatically from season + round'}</span>
          {'\n'}
          <span className="tok-kw">const</span>
          {' carData = '}
          <span className="tok-kw">await</span>
          {' f1.telemetry.'}
          <span className="tok-fn">getCarData</span>
          {'('}
          <span className="tok-num">2024</span>
          {', '}
          <span className="tok-num">1</span>
          {', '}
          <span className="tok-str">{`'VER'`}</span>
          {')'}
          {'\n'}
          <span className="tok-cmt">{'// → 34,819 CarData samples. Cached on first fetch.'}</span>
          {'\n\n'}
          <span className="tok-cmt">{'// Top speed at Bahrain'}</span>
          {'\n'}
          <span className="tok-kw">const</span>
          {' topSpeed = Math.'}
          <span className="tok-fn">max</span>
          {'(...carData.'}
          <span className="tok-fn">map</span>
          {'(d '}
          <span className="tok-op">=&gt;</span>
          {' d.speed))'}
          {'\n'}
          {'console.'}
          <span className="tok-fn">log</span>
          {'(topSpeed)  '}
          <span className="tok-cmt">{'// → 342 (km/h)'}</span>
          {'\n\n'}
          <span className="tok-cmt">{'// Tyre strategy'}</span>
          {'\n'}
          <span className="tok-kw">const</span>
          {' stints = '}
          <span className="tok-kw">await</span>
          {' f1.telemetry.'}
          <span className="tok-fn">getStints</span>
          {'('}
          <span className="tok-num">2024</span>
          {', '}
          <span className="tok-num">1</span>
          {', '}
          <span className="tok-str">{`'HAM'`}</span>
          {')'}
          {'\n'}
          {'stints.'}
          <span className="tok-fn">forEach</span>
          {'(s '}
          <span className="tok-op">=&gt;</span>
          {'\n  console.'}
          <span className="tok-fn">log</span>
          {'('}
          <span className="tok-str">{`\`\${s.compound} — laps \${s.lapStart}–\${s.lapEnd}\``}</span>
          {')'}
        </pre>
      </div>

      {/* Utils */}
      <div
        id="tab-utils"
        role="tabpanel"
        className={`code-pane${activeTab === 'tab-utils' ? ' active' : ''}`}
      >
        <pre>
          <span className="tok-kw">import</span>
          {' { f1 } '}
          <span className="tok-kw">from</span>
          {' '}
          <span className="tok-str">{`'@paraspatankar/f1js'`}</span>
          {'\n\n'}
          <span className="tok-cmt">{'// Parse a lap time string into milliseconds'}</span>
          {'\n'}
          {'f1.utils.'}
          <span className="tok-fn">parseLapTime</span>
          {'('}
          <span className="tok-str">{`'1:23.456'`}</span>
          {')         '}
          <span className="tok-cmt">{'// → 83456'}</span>
          {'\n\n'}
          <span className="tok-cmt">{'// Format milliseconds back to M:SS.mmm'}</span>
          {'\n'}
          {'f1.utils.'}
          <span className="tok-fn">formatLapTime</span>
          {'('}
          <span className="tok-num">83456</span>
          {')             '}
          <span className="tok-cmt">{"// → '1:23.456'"}</span>
          {'\n\n'}
          <span className="tok-cmt">{'// Calculate the gap between two laps'}</span>
          {'\n'}
          {'f1.utils.'}
          <span className="tok-fn">lapGap</span>
          {'('}
          <span className="tok-str">{`'1:23.456'`}</span>
          {', '}
          <span className="tok-str">{`'1:23.891'`}</span>
          {')  '}
          <span className="tok-cmt">{"// → '+0.435'"}</span>
        </pre>
      </div>
    </div>
  )
}
