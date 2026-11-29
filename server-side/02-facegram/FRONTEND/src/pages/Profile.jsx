import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import api, { STORAGE_URL } from '../api'

function Profile() {
  const { username } = useParams()

  const [profile, setProfile] = useState(null)
  const [followers, setFollowers] = useState([])
  const [following, setFollowing] = useState([])
  const [notFound, setNotFound] = useState(false)
  const [loading, setLoading] = useState(true)
  const [processing, setProcessing] = useState(false)

  async function loadProfile() {
    try {
      const response = await api.get(`/users/${username}`)
      const data = response.data

      setProfile(data)
      setNotFound(false)
      document.title = `${data.full_name} (@${data.username}) - Facegram`

      if (Array.isArray(data.posts)) {
        const followersResponse = await api.get(`/users/${username}/followers`)
        const followingResponse = await api.get(`/users/${username}/following`)

        setFollowers(followersResponse.data.followers.filter((user) => !user.is_requested))
        setFollowing(followingResponse.data.following.filter((user) => !user.is_requested))
      } else {
        setFollowers([])
        setFollowing([])
      }
    } catch (err) {
      if (err.response && err.response.status === 404) {
        setNotFound(true)
        document.title = 'User not found - Facegram'
      } else {
        console.log(err.response?.data)
      }
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    setLoading(true)
    setProfile(null)
    loadProfile()
  }, [username])

  async function handleFollow() {
    setProcessing(true)

    try {
      if (profile.following_status === 'not-following') {
        await api.post(`/users/${username}/follow`)
      } else {
        await api.delete(`/users/${username}/unfollow`)
      }

      await loadProfile()
    } catch (err) {
      alert(err.response?.data?.message ?? 'Something went wrong')
    } finally {
      setProcessing(false)
    }
  }

  async function handleDelete(postId) {
    if (!window.confirm('Delete this post?')) {
      return
    }

    try {
      await api.delete(`/posts/${postId}`)
      await loadProfile()
    } catch (err) {
      alert(err.response?.data?.message ?? 'Failed to delete post')
    }
  }

  if (loading) {
    return (
      <main className="mt-5">
        <div className="container py-5">
          <p className="text-center text-muted">Loading...</p>
        </div>
      </main>
    )
  }

  if (notFound || !profile) {
    return (
      <main className="mt-5">
        <div className="container py-5">
          <div className="card py-4">
            <div className="card-body text-center">User not found</div>
          </div>
        </div>
      </main>
    )
  }

  const canSeePosts = Array.isArray(profile.posts)

  let followButtonText = 'Follow'
  if (profile.following_status === 'requested') {
    followButtonText = 'Requested'
  } else if (profile.following_status === 'following') {
    followButtonText = 'Following'
  }

  return (
    <main className="mt-5">
      <div className="container py-5">
        <div className="px-5 py-4 bg-light mb-4 d-flex align-items-center justify-content-between">
          <div>
            <div className="d-flex align-items-center gap-2 mb-2">
              <h5 className="mb-0">{profile.full_name}</h5>
              <span>@{profile.username}</span>
            </div>
            <small className="mb-0 text-muted">{profile.bio}</small>
          </div>

          <div>
            {profile.is_your_account ? (
              <Link to="/posts/create" className="btn btn-primary w-100 mb-2">
                + Create new post
              </Link>
            ) : (
              <button
                type="button"
                className={`btn w-100 mb-2 ${profile.following_status === 'not-following' ? 'btn-primary' : 'btn-secondary'}`}
                onClick={handleFollow}
                disabled={processing}
              >
                {followButtonText}
              </button>
            )}

            <div className="d-flex gap-3">
              <div>
                <div className="profile-label"><b>{profile.posts_count}</b> posts</div>
              </div>

              <div className="profile-dropdown">
                <div className="profile-label"><b>{profile.followers_count}</b> followers</div>
                {canSeePosts && followers.length > 0 && (
                  <div className="profile-list">
                    <div className="card">
                      <div className="card-body">
                        {followers.map((user) => (
                          <div className="profile-user" key={user.id}>
                            <Link to={`/users/${user.username}`}>@{user.username}</Link>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="profile-dropdown">
                <div className="profile-label"><b>{profile.following_count}</b> following</div>
                {canSeePosts && following.length > 0 && (
                  <div className="profile-list">
                    <div className="card">
                      <div className="card-body">
                        {following.map((user) => (
                          <div className="profile-user" key={user.id}>
                            <Link to={`/users/${user.username}`}>@{user.username}</Link>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {canSeePosts ? (
          <div className="row justify-content-center">
            {profile.posts.length === 0 && (
              <p className="text-center text-muted">No posts yet</p>
            )}

            {profile.posts.map((post) => (
              <div className="col-md-4" key={post.id}>
                <div className="card mb-4">
                  <div className="card-body">
                    <div className="card-images mb-2">
                      {post.attachments.map((attachment) => (
                        <img
                          key={attachment.id}
                          src={`${STORAGE_URL}/${attachment.storage_path}`}
                          alt="image"
                          className="w-100"
                        />
                      ))}
                    </div>
                    <p className="mb-0 text-muted">{post.caption}</p>

                    {profile.is_your_account && (
                      <button
                        type="button"
                        className="btn btn-outline-danger btn-sm mt-2"
                        onClick={() => handleDelete(post.id)}
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="card py-4">
            <div className="card-body text-center">
              &#128274; The account is private
            </div>
          </div>
        )}
      </div>
    </main>
  )
}

export default Profile