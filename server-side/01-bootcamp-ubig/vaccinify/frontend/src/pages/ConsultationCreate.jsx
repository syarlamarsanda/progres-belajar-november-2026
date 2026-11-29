import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BASE_URL } from '../api'
import Footer from '../components/Footer'

function ConsultationCreate() {
  const [hasDisease, setHasDisease] = useState('no')
  const [diseaseHistory, setDiseaseHistory] = useState('')
  const [hasSymptoms, setHasSymptoms] = useState('no')
  const [currentSymptoms, setCurrentSymptoms] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    const token = localStorage.getItem('token')

    const response = await fetch(`${BASE_URL}/consultations?token=${token}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        disease_history: hasDisease === 'yes' ? diseaseHistory : null,
        current_symptoms: hasSymptoms === 'yes' ? currentSymptoms : null,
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
            <h1 className="display-4">Request Consultation</h1>
          </div>
        </header>

        <div className="container">
          <form onSubmit={handleSubmit}>
            {error && <div className="alert alert-danger">{error}</div>}

            <div className="row mb-4">
              <div className="col-md-6">
                <div className="form-group">
                  <div className="d-flex align-items-center mb-3">
                    <label htmlFor="disease-history" className="mr-3 mb-0">Do you have disease history ?</label>
                    <select
                      className="form-control-sm"
                      value={hasDisease}
                      onChange={(e) => setHasDisease(e.target.value)}
                    >
                      <option value="yes">Yes, I have</option>
                      <option value="no">No</option>
                    </select>
                  </div>
                  {hasDisease === 'yes' && (
                    <textarea
                      id="disease-history"
                      className="form-control"
                      cols="30"
                      rows="10"
                      placeholder="Describe your disease history"
                      value={diseaseHistory}
                      onChange={(e) => setDiseaseHistory(e.target.value)}
                    />
                  )}
                </div>
              </div>
            </div>

            <div className="row mb-4">
              <div className="col-md-6">
                <div className="form-group">
                  <div className="d-flex align-items-center mb-3">
                    <label htmlFor="current-symptoms" className="mr-3 mb-0">Do you have symptoms now ?</label>
                    <select
                      className="form-control-sm"
                      value={hasSymptoms}
                      onChange={(e) => setHasSymptoms(e.target.value)}
                    >
                      <option value="yes">Yes, I have</option>
                      <option value="no">No</option>
                    </select>
                  </div>
                  {hasSymptoms === 'yes' && (
                    <textarea
                      id="current-symptoms"
                      className="form-control"
                      cols="30"
                      rows="10"
                      placeholder="Describe your current symptoms"
                      value={currentSymptoms}
                      onChange={(e) => setCurrentSymptoms(e.target.value)}
                    />
                  )}
                </div>
              </div>
            </div>

            <button type="submit" className="btn btn-primary">Send Request</button>
          </form>
        </div>
      </main>

      <Footer />
    </>
  )
}

export default ConsultationCreate