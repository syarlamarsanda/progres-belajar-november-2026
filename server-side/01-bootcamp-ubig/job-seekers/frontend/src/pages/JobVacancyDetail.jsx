import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { BASE_URL } from '../api'
import Footer from '../components/Footer'

function JobVacancyDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [vacancy, setVacancy] = useState(null)
  const [selectedPositions, setSelectedPositions] = useState([])
  const [notes, setNotes] = useState('')

  useEffect(() => {
    const token = localStorage.getItem('token')

    async function loadVacancy() {
      const response = await fetch(`${BASE_URL}/job_vacancies/${id}?token=${token}`, {
        headers: {
          'Accept': 'application/json',
        },
      })
      const data = await response.json()

      setVacancy(data.vacancy ?? null)
    }

    loadVacancy()
  }, [id])

  function isFull(position) {
    return position.apply_count >= position.apply_capacity
  }

  function togglePosition(positionId, checked) {
    if (checked) {
      setSelectedPositions([...selectedPositions, positionId])
    } else {
      setSelectedPositions(selectedPositions.filter((item) => item !== positionId))
    }
  }

  async function handleApply(e) {
    e.preventDefault()

    const token = localStorage.getItem('token')

    const response = await fetch(`${BASE_URL}/applications?token=${token}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        vacancy_id: id,
        positions: selectedPositions,
        notes: notes,
      }),
    })

    const data = await response.json()

    alert(data.message)
    navigate('/dashboard')
  }

  if (vacancy === null) {
    return (
      <div className="container">
        <p>Loading...</p>
      </div>
    )
  }

  return (
    <>
      <main>
        <header className="jumbotron">
          <div className="container text-center">
            <div>
              <h1 className="display-4">{vacancy.company}</h1>
              <span className="text-muted">{vacancy.address}</span>
            </div>
          </div>
        </header>

        <div className="container">
          <div className="row mb-3">
            <div className="col-md-12">
              <div className="form-group">
                <h3>Description</h3>
                {vacancy.description}
              </div>
            </div>
          </div>

          <div className="row mb-3">
            <div className="col-md-12">
              <div className="form-group">
                <h3>Select position</h3>
                <table className="table table-bordered table-hover table-striped">
                  <tbody>
                    <tr>
                      <th width="1">#</th>
                      <th>Position</th>
                      <th>Capacity</th>
                      <th>Application / Max</th>
                      <th
                        rowSpan={vacancy.available_position.length + 1}
                        style={{ verticalAlign: 'middle', whiteSpace: 'nowrap' }}
                        width="1"
                      >
                        <button type="button" className="btn btn-primary btn-lg" onClick={handleApply}>
                          Apply for this job
                        </button>
                      </th>
                    </tr>
                    {vacancy.available_position.map((position) => (
                      <tr key={position.id} className={isFull(position) ? 'table-warning' : ''}>
                        <td>
                          <input
                            type="checkbox"
                            disabled={isFull(position)}
                            checked={selectedPositions.includes(position.id)}
                            onChange={(e) => togglePosition(position.id, e.target.checked)}
                          />
                        </td>
                        <td>{position.position}</td>
                        <td>{position.capacity}</td>
                        <td>{position.apply_count}/{position.apply_capacity}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="col-md-12">
              <div className="form-group">
                <div className="d-flex align-items-center mb-3">
                  <label className="mr-3 mb-0">Notes for Company</label>
                </div>
                <textarea
                  className="form-control"
                  cols="30"
                  rows="6"
                  placeholder="Explain why you should be accepted"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}

export default JobVacancyDetail