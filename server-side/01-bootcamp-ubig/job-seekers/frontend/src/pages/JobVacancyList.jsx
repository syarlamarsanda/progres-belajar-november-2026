import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BASE_URL } from '../api'
import Footer from '../components/Footer'

function JobVacancyList() {
  const [vacancies, setVacancies] = useState([])
  const [appliedIds, setAppliedIds] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem('token')

    async function loadData() {
      const vacancyResponse = await fetch(`${BASE_URL}/job_vacancies?token=${token}`, {
        headers: {
          'Accept': 'application/json',
        },
      })
      const vacancyData = await vacancyResponse.json()

      const applicationResponse = await fetch(`${BASE_URL}/applications?token=${token}`, {
        headers: {
          'Accept': 'application/json',
        },
      })
      const applicationData = await applicationResponse.json()

      const applications = applicationData.vacancies ?? []

      setVacancies(vacancyData.vacancies ?? [])
      setAppliedIds(applications.map((application) => application.id))
      setLoading(false)
    }

    loadData()
  }, [])

  function positionText(vacancy) {
    return vacancy.available_position
      .map((position) => `${position.position} (${position.capacity})`)
      .join(', ')
  }

  return (
    <>
      <main>
        <header className="jumbotron">
          <div className="container">
            <h1 className="display-4">Job Vacancies</h1>
          </div>
        </header>

        <div className="container mb-5">
          <div className="section-header mb-4">
            <h4 className="section-title text-muted font-weight-normal">List of Job Vacancies</h4>
          </div>

          <div className="section-body">
            {loading && <p>Loading...</p>}

            {vacancies.map((vacancy) => {
              const applied = appliedIds.includes(vacancy.id)

              return (
                <article key={vacancy.id} className={applied ? 'spot unavailable' : 'spot'}>
                  <div className="row">
                    <div className="col-5">
                      <h5 className="text-primary">{vacancy.company}</h5>
                      <span className="text-muted">{vacancy.address}</span>
                    </div>
                    <div className="col-4">
                      <h5>Available Position (Capacity)</h5>
                      <span className="text-muted">{positionText(vacancy)}</span>
                    </div>
                    <div className="col-3">
                      {applied ? (
                        <div className="bg-success text-white p-2">
                          Vacancies have been submitted
                        </div>
                      ) : (
                        <button
                          type="button"
                          className="btn btn-danger btn-lg btn-block"
                          onClick={() => navigate(`/job_vacancies/${vacancy.id}`)}
                        >
                          Detail / Apply
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}

export default JobVacancyList