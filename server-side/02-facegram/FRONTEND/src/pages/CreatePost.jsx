import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api'
import { getUser } from '../auth'
import FieldError from '../components/FieldError'

function CreatePost() {
  const navigate = useNavigate()
  const me = getUser()

  const [caption, setCaption] = useState('')
  const [files, setFiles] = useState([])
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    document.title = 'Create New Post - Facegram'
  }, [])

  function handleFileChange(e) {
    setFiles(Array.from(e.target.files))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setMessage('')
    setErrors({})
    setLoading(true)

    const formData = new FormData()
    formData.append('caption', caption)

    files.forEach((file) => {
      formData.append('attachments[]', file)
    })

    try {
      await api.post('/posts', formData)
      navigate(`/users/${me.username}`)
    } catch (err) {
      if (err.response) {
        setMessage(err.response.data.message)
        setErrors(err.response.data.errors ?? {})
      } else {
        setMessage('Cannot connect to server')
      }
    } finally {
      setLoading(false)
    }
  }

  const attachmentErrors = Object.entries(errors)
    .filter(([key]) => key.startsWith('attachments'))
    .flatMap(([, messages]) => messages)

  return (
    <main className="mt-5">
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-5">
            <div className="card">
              <div className="card-header d-flex align-items-center justify-content-between bg-transparent py-3">
                <h5 className="mb-0">Create new post</h5>
              </div>
              <div className="card-body">
                {message && (
                  <div className="alert alert-danger py-2">{message}</div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="mb-2">
                    <label htmlFor="caption">Caption</label>
                    <textarea
                      className={`form-control ${errors.caption ? 'is-invalid' : ''}`}
                      name="caption"
                      id="caption"
                      cols="30"
                      rows="3"
                      value={caption}
                      onChange={(e) => setCaption(e.target.value)}
                    ></textarea>
                    <FieldError messages={errors.caption} />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="attachments">Image(s)</label>
                    <input
                      type="file"
                      className={`form-control ${attachmentErrors.length > 0 ? 'is-invalid' : ''}`}
                      id="attachments"
                      name="attachments"
                      accept="image/png, image/jpeg, image/webp, image/gif"
                      multiple
                      onChange={handleFileChange}
                    />
                    <FieldError messages={attachmentErrors.length > 0 ? attachmentErrors : null} />

                    {files.length > 0 && (
                      <small className="text-muted d-block mt-1">
                        {files.length} file selected: {files.map((file) => file.name).join(', ')}
                      </small>
                    )}
                  </div>

                  <button type="submit" className="btn btn-primary w-100" disabled={loading}>
                    {loading ? 'Uploading...' : 'Share'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default CreatePost