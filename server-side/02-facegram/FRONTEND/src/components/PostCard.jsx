import { Link } from 'react-router-dom'
import { STORAGE_URL } from '../api'
import { timeAgo } from '../utils'

function PostCard({ post }) {
  return (
    <div className="card mb-4">
      <div className="card-header d-flex align-items-center justify-content-between bg-transparent py-3">
        <h6 className="mb-0">{post.user.full_name}</h6>
        <small className="text-muted">{timeAgo(post.created_at)}</small>
      </div>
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
        <p className="mb-0 text-muted">
          <b><Link to={`/users/${post.user.username}`}>{post.user.username}</Link></b> {post.caption}
        </p>
      </div>
    </div>
  )
}

export default PostCard