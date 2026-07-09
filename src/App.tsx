import { useMemo, useState } from 'react'
import { MarathonGrid } from './components/MarathonGrid'
import { continentImages, marathons } from './data/marathons'
import type { Continent } from './types/marathon'
import { sortMarathonsByDate } from './utils/date'

const sortedMarathons = sortMarathonsByDate(marathons)
const continents: Continent[] = ['Europe', 'Asia', 'America', 'Africa', 'Oceania']

function App() {
  const [selectedContinent, setSelectedContinent] = useState<Continent | null>(null)
  const selectedMarathons = useMemo(
    () =>
      selectedContinent
        ? sortMarathonsByDate(
            marathons.filter((marathon) => marathon.continent === selectedContinent),
          )
        : [],
    [selectedContinent],
  )

  return (
    <main className="app-shell">
      <section className="page-header" aria-labelledby="page-title">
        <div>
          <p className="eyebrow">42K marathon discovery</p>
          <h1 id="page-title">Marathons around the world</h1>
          <p className="page-intro">
            Choose a continent, browse major city marathons ordered by race date,
            and save local reminders for upcoming entries.
          </p>
        </div>
        <div className="header-stat" aria-label={`${sortedMarathons.length} marathons listed`}>
          <span>{sortedMarathons.length}</span>
          <small>race cards</small>
        </div>
      </section>

      <section className="continent-grid" aria-label="Choose a continent">
        {continents.map((continent) => {
          const continentMarathons = marathons.filter((marathon) => marathon.continent === continent)
          const isSelected = selectedContinent === continent

          return (
            <button
              className={`continent-card${isSelected ? ' continent-card-active' : ''}`}
              type="button"
              key={continent}
              onClick={() => setSelectedContinent(continent)}
              aria-pressed={isSelected}
            >
              <img src={continentImages[continent]} alt="" className="continent-image" />
              <span className="continent-overlay" />
              <span className="continent-card-content">
                <strong>{continent}</strong>
                <span>{continentMarathons.length} marathons</span>
              </span>
            </button>
          )
        })}
      </section>

      {selectedContinent ? (
        <>
          <section className="continent-header" aria-labelledby="continent-title">
            <div>
              <p className="eyebrow">Selected continent</p>
              <h2 id="continent-title">{selectedContinent}</h2>
            </div>
            <button type="button" onClick={() => setSelectedContinent(null)}>
              Back to continents
            </button>
          </section>

          <MarathonGrid marathons={selectedMarathons} />
        </>
      ) : null}
    </main>
  )
}

export default App
