import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { BASE_URL } from '../api'
import Footer from '../components/Footer'

function serveText(serve) {
  if (serve === 1) {
    return 'Only first vaccination'
  }
  if (serve === 2) {
    return 'Only second vaccination'
  }
  return 'Both vaccination'
}

function SpotList() {
  const [spots, setSpots] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()

  const vaccination = searchParams.get('vaccination') || 'first'
  const user = JSON.parse(localStorage.getItem('user'))

  useEffect(() => {
    const token = localStorage.getItem('token')

    async function loadSpots() {
      const response = await fetch(`${BASE_URL}/spots?token=${token}`, {
        headers: {
          'Accept': 'application/json',
        },
      })
      const data = await response.json()

      setSpots(data.spots)
      setLoading(false)
    }

    loadSpots()
  }, [])

  function canServe(spot) {
    if (spot.serve === 3) {
      return true
    }
    if (vaccination === 'first' && spot.serve === 1) {
      return true
    }
    if (vaccination === 'second' && spot.serve === 2) {
      return true
    }
    return false
  }

  function availableVaccines(spot) {
    const names = Object.keys(spot.available_vaccines).filter(
      (name) => spot.available_vaccines[name] === true
    )
    return names.join(', ') + '.'
  }

  function handleClick(spot) {
    if (!canServe(spot)) {
      return
    }
    navigate(`/spots/${spot.id}?vaccination=${vaccination}`)
  }

  return (
    <>
      <main>
        <header className="jumbotron">
          <div className="container">
            <h1 className="display-4">
              {vaccination === 'first' ? 'First Vaccination' : 'Second Vaccination'}
            </h1>
          </div>
        </header>

        <div className="container mb-5">
          <div className="section-header mb-4">
            <h4 className="section-title text-muted font-weight-normal">
              List Vaccination Spots in {user.regional.district}
            </h4>
          </div>

          <div className="section-body">
            {loading && <p>Loading...</p>}

            {spots.map((spot) => (
              <article
                key={spot.id}
                className={canServe(spot) ? 'spot' : 'spot unavailable'}
                onClick={() => handleClick(spot)}
              >
                <div className="row">
                  <div className="col-5">
                    <h5 className="text-primary">{spot.name}</h5>
                    <span className="text-muted">{spot.address}</span>
                  </div>
                  <div className="col-4">
                    <h5>Available vaccines</h5>
                    <span className="text-muted">{availableVaccines(spot)}</span>
                  </div>
                  <div className="col-3">
                    <h5>Serve</h5>
                    <span className="text-muted">{serveText(spot.serve)}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}

export default SpotList