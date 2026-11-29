import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { BASE_URL } from '../api'
import Footer from '../components/Footer'

const SESSIONS = [
  { name: 'Session 1', time: '09:00 - 11:00' },
  { name: 'Session 2', time: '13:00 - 15:00' },
  { name: 'Session 3', time: '15:00 - 17:00' },
]

function todayDate() {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function SpotDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [date, setDate] = useState(todayDate())
  const [spot, setSpot] = useState(null)
  const [count, setCount] = useState(0)

  useEffect(() => {
    const token = localStorage.getItem('token')

    async function loadSpot() {
      const response = await fetch(`${BASE_URL}/spots/${id}?token=${token}&date=${date}`, {
        headers: {
          'Accept': 'application/json',
        },
      })
      const data = await response.json()

      setSpot(data.spot)
      setCount(data.vaccinations_count)
    }

    loadSpot()
  }, [id, date])

  async function handleRegister(e) {
    e.preventDefault()

    const token = localStorage.getItem('token')

    const response = await fetch(`${BASE_URL}/vaccinations?token=${token}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        spot_id: id,
        date: date,
      }),
    })

    const data = await response.json()

    alert(data.message)
    navigate('/dashboard')
  }

  if (spot === null) {
    return (
      <div className="container">
        <p>Loading...</p>
      </div>
    )
  }

  const slotsPerSession = Math.ceil(spot.capacity / 3)

  function slotClass(number) {
    if (number <= count) {
      return 'slot filled'
    }
    if (number === count + 1) {
      return 'slot bg-primary text-white'
    }
    return 'slot'
  }

  return (
    <>
      <main>
        <header className="jumbotron">
          <div className="container d-flex justify-content-between align-items-center">
            <div>
              <h1 className="display-4">{spot.name}</h1>
              <span className="text-muted">{spot.address}</span>
            </div>
            <a href="#" className="btn btn-primary" onClick={handleRegister}>Register vaccination</a>
          </div>
        </header>

        <div className="container">
          <div className="row mb-3">
            <div className="col-md-3">
              <div className="form-group">
                <label htmlFor="vaccination-date">Select vaccination date</label>
                <input
                  type="date"
                  className="form-control"
                  id="vaccination-date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="row mb-5">
            {SESSIONS.map((session, index) => {
              const start = index * slotsPerSession + 1
              const numbers = []
              for (let number = start; number < start + slotsPerSession && number <= spot.capacity; number++) {
                numbers.push(number)
              }

              return (
                <div className="col-md-4" key={session.name}>
                  <div className="card card-default">
                    <div className="card-body">
                      <div className="d-flex align-items-center justify-content-between mb-3">
                        <h4>{session.name}</h4>
                        <span className="text-muted">{session.time}</span>
                      </div>
                      <div>
                        <div className="row">
                          {numbers.map((number) => (
                            <div className="col-4 mb-4" key={number}>
                              <div className={slotClass(number)}> #{number} </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}

export default SpotDetail