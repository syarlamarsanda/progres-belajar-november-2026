import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api'
import { getUser } from '../auth'
import PostCard from '../components/PostCard'

function Home() {
  const me = getUser()

  const [posts, setPosts] = useState([])
  const [loadingPosts, setLoadingPosts] = useState(false)
  const [hasMore, setHasMore] = useState(true)
  const [users, setUsers] = useState([])
  const [requests, setRequests] = useState([])

  const loadingRef = useRef(false)
  const hasMoreRef = useRef(true)
  const countRef = useRef(0)

  async function loadPosts(size) {
    if (loadingRef.current) {
      return
    }

    loadingRef.current = true
    setLoadingPosts(true)

    try {
      const response = await api.get('/posts', {
        params: {
          page: 0,
          size: size,
        },
      })

      const data = response.data.posts
      setPosts(data)
      countRef.current = data.length

      if (data.length < size) {
        hasMoreRef.current = false
        setHasMore(false)
      }
    } catch (err) {
      console.log(err.response?.data)
    } finally {
      loadingRef.current = false
      setLoadingPosts(false)
    }
  }

  async function loadUsers() {
    try {
      const response = await api.get('/users')
      setUsers(response.data.users)
    } catch (err) {
      console.log(err.response?.data)
    }
  }

  async function loadRequests() {
    try {
      const response = await api.get(`/users/${me.username}/followers`)
      const pending = response.data.followers.filter((follower) => follower.is_requested)
      setRequests(pending)
    } catch (err) {
      console.log(err.response?.data)
    }
  }

  async function handleConfirm(username) {
    try {
      await api.put(`/users/${username}/accept`)
      setRequests(requests.filter((request) => request.username !== username))
    } catch (err) {
      alert(err.response?.data?.message ?? 'Failed to accept')
    }
  }

  useEffect(() => {
    document.title = 'Home - Facegram'

    loadPosts(10)
    loadUsers()
    loadRequests()

    function handleScroll() {
      const isBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 5

      if (isBottom && hasMoreRef.current) {
        loadPosts(countRef.current + 7)
      }
    }

    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const showRequests = Boolean(me?.is_private) && requests.length > 0

  return (
    <main className="mt-5">
      <div className="container py-5">
        <div className="row justify-content-between">
          <div className="col-md-8">
            <h5 className="mb-3">News Feed</h5>

            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}

            {loadingPosts && (
              <p className="text-center text-muted">Loading...</p>
            )}

            {!loadingPosts && posts.length === 0 && (
              <p className="text-center text-muted">No posts yet</p>
            )}

            {!hasMore && posts.length > 0 && (
              <p className="text-center text-muted">No more posts</p>
            )}
          </div>

          <div className="col-md-4">
            {showRequests && (
              <div className="request-follow mb-4">
                <h6 className="mb-3">Follow Requests</h6>
                <div className="request-follow-list">
                  {requests.map((request) => (
                    <div className="card mb-2" key={request.id}>
                      <div className="card-body d-flex align-items-center justify-content-between p-2">
                        <Link to={`/users/${request.username}`}>@{request.username}</Link>
                        <button
                          type="button"
                          className="btn btn-primary btn-sm"
                          onClick={() => handleConfirm(request.username)}
                        >
                          Confirm
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="explore-people">
              <h6 className="mb-3">Explore People</h6>
              <div className="explore-people-list">
                {users.map((user) => (
                  <div className="card mb-2" key={user.id}>
                    <div className="card-body p-2">
                      <Link to={`/users/${user.username}`}>@{user.username}</Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Home