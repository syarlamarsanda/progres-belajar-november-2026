import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { BASE_URL } from '../api'
import Footer from '../components/Footer'

function formatDate(date) {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

function ConsultationBadge({ status }) {
  if (status === 'pending') {
    return <span className="badge badge-info">Pending</span>
  }
  if (status === 'accepted') {
    return <span className="badge badge-primary">Accepted</span>
  }
  return <span className="badge badge-danger">Rejected</span>
}

function RegisterBox({ title, to }) {
  return (
    <div className="col-md-4">
      <div className="card card-default">
        <div className="card-header border-0">
          <h5 className="mb-0">{title}</h5>
        </div>
        <div className="card-body">
          <Link to={to}>+ Register vaccination</Link>
        </div>
      </div>
    </div>
  )
}

function VaccinationBox({ title, vaccination }) {
  return (
    <div className="col-md-4">
      <div className="card card-default">
        <div className="card-header border-0">
          <h5 className="mb-0">{title}</h5>
        </div>
        <div className="card-body p-0">
          <table className="table table-striped mb-0">
            <tbody>
              <tr>
                <th>Status</th>
                <td className="text-muted">
                  {vaccination.status === 'done' ? (
                    <span className="badge badge-primary">Vaccinated</span>
                  ) : (
                    <span className="badge badge-info">Registered</span>
                  )}
                </td>
              </tr>
              <tr>
                <th>Date</th>
                <td className="text-muted">{formatDate(vaccination.vaccination_date)}</td>
              </tr>
              <tr>
                <th>Spot</th>
                <td className="text-muted">{vaccination.spot.name}</td>
              </tr>
              <tr>
                <th>Vaccine</th>
                <td className="text-muted">{vaccination.vaccine ? vaccination.vaccine.name : '-'}</td>
              </tr>
              <tr>
                <th>Vaccinator</th>
                <td className="text-muted">{vaccination.vaccinator ? vaccination.vaccinator.name : '-'}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function Dashboard() {
  const [consultation, setConsultation] = useState(null)
  const [vaccinations, setVaccinations] = useState({ first: null, second: null })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('token')

    async function loadData() {
      const consultationResponse = await fetch(`${BASE_URL}/consultations?token=${token}`, {
        headers: {
          'Accept': 'application/json',
        },
      })
      const consultationData = await consultationResponse.json()

      const vaccinationResponse = await fetch(`${BASE_URL}/vaccinations?token=${token}`, {
        headers: {
          'Accept': 'application/json',
        },
      })
      const vaccinationData = await vaccinationResponse.json()

      setConsultation(consultationData.consultation)
      setVaccinations(vaccinationData.vaccinations)
      setLoading(false)
    }

    loadData()
  }, [])

  if (loading) {
    return (
      <div className="container">
        <p>Loading...</p>
      </div>
    )
  }

  const isAccepted = consultation !== null && consultation.status === 'accepted'
  const showSecond = vaccinations.first !== null && (vaccinations.first.status === 'done' || vaccinations.second !== null)

  return (
    <>
      <main>
        <header className="jumbotron">
          <div className="container">
            <h1 className="display-4">Dashboard</h1>
          </div>
        </header>

        <div className="container">

          <section className="consultation-section mb-5">
            <div className="section-header mb-3">
              <h4 className="section-title text-muted">My Consultation</h4>
            </div>
            <div className="row">
              {consultation === null ? (
                <div className="col-md-4">
                  <div className="card card-default">
                    <div className="card-header">
                      <h5 className="mb-0">Consultation</h5>
                    </div>
                    <div className="card-body">
                      <Link to="/consultation">+ Request consultation</Link>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="col-md-4">
                  <div className="card card-default">
                    <div className="card-header border-0">
                      <h5 className="mb-0">Consultation</h5>
                    </div>
                    <div className="card-body p-0">
                      <table className="table table-striped mb-0">
                        <tbody>
                          <tr>
                            <th>Status</th>
                            <td><ConsultationBadge status={consultation.status} /></td>
                          </tr>
                          <tr>
                            <th>Disease History</th>
                            <td className="text-muted">{consultation.disease_history || '-'}</td>
                          </tr>
                          <tr>
                            <th>Current Symptoms</th>
                            <td className="text-muted">{consultation.current_symptoms || '-'}</td>
                          </tr>
                          <tr>
                            <th>Doctor Name</th>
                            <td className="text-muted">{consultation.doctor ? consultation.doctor.name : '-'}</td>
                          </tr>
                          <tr>
                            <th>Doctor Notes</th>
                            <td className="text-muted">{consultation.doctor_notes || '-'}</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </section>

          <section className="consultation-section mb-5">
            <div className="section-header mb-3">
              <h4 className="section-title text-muted">Vaccinations</h4>
            </div>
            <div className="section-body">
              {!isAccepted ? (
                <div className="row mb-4">
                  <div className="col-md-12">
                    <div className="alert alert-warning">
                      Your consultation must be approved by doctor to get the vaccine.
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  <div className="row mb-4">
                    {vaccinations.first !== null ? (
                      <VaccinationBox title="First Vaccination" vaccination={vaccinations.first} />
                    ) : (
                      <RegisterBox title="First Vaccination" to="/spots?vaccination=first" />
                    )}
                  </div>

                  {showSecond && (
                    <div className="row">
                      {vaccinations.second !== null ? (
                        <VaccinationBox title="Second Vaccination" vaccination={vaccinations.second} />
                      ) : (
                        <RegisterBox title="Second Vaccination" to="/spots?vaccination=second" />
                      )}
                    </div>
                  )}
                </>
              )}
            </div>
          </section>

        </div>
      </main>

      <Footer />
    </>
  )
}

export default Dashboard