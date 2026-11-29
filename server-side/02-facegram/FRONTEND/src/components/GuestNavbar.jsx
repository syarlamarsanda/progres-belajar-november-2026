import { Link } from 'react-router-dom'

function GuestNavbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary fixed-top">
      <div className="container">
        <Link className="navbar-brand m-auto" to="/">Facegram</Link>
      </div>
    </nav>
  )
}

export default GuestNavbar