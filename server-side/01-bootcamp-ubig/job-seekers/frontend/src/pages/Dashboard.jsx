import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { BASE_URL } from '../api'
import { categoryName } from '../categories'
import Footer from '../components/Footer'

function formatDate(date) {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

function StatusBadge({ status }) {
  if (status === 'pending') {
    return <span className="badge badge-info">Pending</span>
  }
  if (status === 'accepted') {
    return <span className="badge badge-success">Accepted</span>
  }
  return <span className="badge badge-danger">Rejected</span>
}

function Dashboard() {
  const [validation, setValidation] = useState(null)
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem('token')

    async function loadData() {
      const validationResponse = await fetch(`${BASE_URL}/validations?token=${token}`, {
        headers: {
          'Accept': 'application/json',
        },
      })

      if (validationResponse.status === 401) {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        navigate('/', { replace: true })
        return
      }

      const validationData = await validationResponse.json()

      const applicationResponse = await fetch(`${BASE_URL}/applications?token=${token}`, {
        headers: {
          'Accept': 'application/json',
        },
      })
      const applicationData = await applicationResponse.json()

      setValidation(validationData.validation ?? null)
      setApplications(applicationData.vacancies ?? [])
      setLoading(false)
    }

    loadData()
  }, [navigate])

  if (loading) {
    return (
      <div className="container">
        <p>Loading...</p>
      </div>
    )
  }

  const isAccepted = validation !== null && validation.status === 'accepted'

  return (
    <>
      <main>
        <header className="jumbotron">
          <div className="container">
            <h1 className="display-4">Dashboard</h1>
          </div>
        </header>

        <div className="container">

          <section className="validation-section mb-5">
            <div className="section-header mb-3">
              <h4 className="section-title text-muted">My Data validation</h4>
            </div>
            <div className="row">
              {validation === null ? (
                <div className="col-md-4">
                  <div className="card card-default">
                    <div className="card-header">
                      <h5 className="mb-0">Data Validation</h5>
                    </div>
                    <div className="card-body">
                      <Link to="/validation" className="btn btn-primary btn-block">+ Request validation</Link>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="col-md-4">
                  <div className="card card-default">
                    <div className="card-header border-0">
                      <h5 className="mb-0">Data Validation</h5>
                    </div>
                    <div className="card-body p-0">
                      <table className="table table-striped mb-0">
                        <tbody>
                          <tr>
                            <th>Status</th>
                            <td><StatusBadge status={validation.status} /></td>
                          </tr>
                          <tr>
                            <th>Job Category</th>
                            <td className="text-muted">{categoryName(validation.job_category_id)}</td>
                          </tr>
                          <tr>
                            <th>Job Position</th>
                            <td className="text-muted">{validation.job_position || '-'}</td>
                          </tr>
                          <tr>
                            <th>Reason Accepted</th>
                            <td className="text-muted">{validation.reason_accepted || '-'}</td>
                          </tr>
                          <tr>
                            <th>Validator</th>
                            <td className="text-muted">{validation.validator ? validation.validator.name : '-'}</td>
                          </tr>
                          <tr>
                            <th>Validator Notes</th>
                            <td className="text-muted">{validation.validator_notes || '-'}</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </section>

          <section className="validation-section mb-5">
            <div className="section-header mb-3">
              <div className="row">
                <div className="col-md-8">
                  <h4 className="section-title text-muted">Job applications</h4>
                </div>
                {isAccepted && (
                  <div className="col-md-4">
                    <Link to="/job_vacancies" className="btn btn-primary btn-lg btn-block">+ Add Job Applications</Link>
                  </div>
                )}
              </div>
            </div>
            <div className="section-body">
              <div className="row mb-4">
                {!isAccepted ? (
                  <div className="col-md-12">
                    <div className="alert alert-warning">
                      Your data validation must be approved by validator to get the applying job
                    </div>
                  </div>
                ) : (
                  applications.map((application) => (
                    <div className="col-md-6 mb-4" key={application.id}>
                      <div className="card card-default">
                        <div className="card-header border-0">
                          <h5 className="mb-0">{application.company}</h5>
                        </div>
                        <div className="card-body p-0">
                          <table className="table table-striped mb-0">
                            <tbody>
                              <tr>
                                <th>Address</th>
                                <td className="text-muted">{application.address}</td>
                              </tr>
                              <tr>
                                <th>Position</th>
                                <td className="text-muted">
                                  <ul>
                                    {application.position.map((item) => (
                                      <li key={item.position}>
                                        {item.position} <StatusBadge status={item.apply_status} />
                                      </li>
                                    ))}
                                  </ul>
                                </td>
                              </tr>
                              <tr>
                                <th>Apply Date</th>
                                <td className="text-muted">{formatDate(application.date)}</td>
                              </tr>
                              <tr>
                                <th>Notes</th>
                                <td className="text-muted">{application.position[0]?.notes || '-'}</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </section>

        </div>
      </main>

      <Footer />
    </>
  )
}

export default Dashboard