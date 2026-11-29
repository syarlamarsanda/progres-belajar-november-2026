import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BASE_URL } from '../api'
import { CATEGORIES } from '../categories'
import Footer from '../components/Footer'

function ValidationCreate() {
  const [jobCategoryId, setJobCategoryId] = useState('')
  const [jobPosition, setJobPosition] = useState('')
  const [hasExperience, setHasExperience] = useState('no')
  const [workExperience, setWorkExperience] = useState('')
  const [reasonAccepted, setReasonAccepted] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    const token = localStorage.getItem('token')

    const response = await fetch(`${BASE_URL}/validations?token=${token}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        job_category_id: jobCategoryId,
        job_position: jobPosition,
        work_experience: hasExperience === 'yes' ? workExperience : null,
        reason_accepted: reasonAccepted,
      }),
    })

    const data = await response.json()

    if (!response.ok) {
      setError(data.message)
      return
    }

    alert(data.message)
    navigate('/dashboard')
  }

  return (
    <>
      <main>
        <header className="jumbotron">
          <div className="container">
            <h1 className="display-4">Request Data Validation</h1>
          </div>
        </header>

        <div className="container">
          <form onSubmit={handleSubmit}>
            {error && <div className="alert alert-danger">{error}</div>}

            <div className="row mb-4">
              <div className="col-md-6">
                <div className="form-group">
                  <div className="d-flex align-items-center mb-3">
                    <label className="mr-3 mb-0">Job Category</label>
                    <select
                      className="form-control-sm"
                      value={jobCategoryId}
                      onChange={(e) => setJobCategoryId(e.target.value)}
                    >
                      <option value="">-- Choose job category --</option>
                      {CATEGORIES.map((category) => (
                        <option key={category.id} value={category.id}>{category.name}</option>
                      ))}
                    </select>
                  </div>
                  {jobCategoryId !== '' && (
                    <textarea
                      className="form-control"
                      cols="30"
                      rows="5"
                      placeholder="Job position sparate with , (comma)"
                      value={jobPosition}
                      onChange={(e) => setJobPosition(e.target.value)}
                    />
                  )}
                </div>
              </div>

              <div className="col-md-6">
                <div className="form-group">
                  <div className="d-flex align-items-center mb-3">
                    <label className="mr-3 mb-0">Work Experiences ?</label>
                    <select
                      className="form-control-sm"
                      value={hasExperience}
                      onChange={(e) => setHasExperience(e.target.value)}
                    >
                      <option value="yes">Yes, I have</option>
                      <option value="no">No</option>
                    </select>
                  </div>
                  {hasExperience === 'yes' && (
                    <textarea
                      className="form-control"
                      cols="30"
                      rows="5"
                      placeholder="Describe your work experiences"
                      value={workExperience}
                      onChange={(e) => setWorkExperience(e.target.value)}
                    />
                  )}
                </div>
              </div>

              <div className="col-md-12">
                <div className="form-group">
                  <div className="d-flex align-items-center mb-3">
                    <label className="mr-3 mb-0">Reason Accepted</label>
                  </div>
                  <textarea
                    className="form-control"
                    cols="30"
                    rows="6"
                    placeholder="Explain why you should be accepted"
                    value={reasonAccepted}
                    onChange={(e) => setReasonAccepted(e.target.value)}
                  />
                </div>
              </div>
            </div>

            {reasonAccepted.trim() !== '' && (
              <button type="submit" className="btn btn-primary">Send Request</button>
            )}
          </form>
        </div>
      </main>

      <Footer />
    </>
  )
}

export default ValidationCreate