import { Link, NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="navbar" role="navigation" aria-label="Main navigation">
      <Link to="/" className="navbar-brand">
        JobPortal
      </Link>
      <ul className="navbar-links">
        <li>
          <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>
            Browse Jobs
          </NavLink>
        </li>
        <li>
          <NavLink to="/post-job" className={({ isActive }) => isActive ? 'active' : ''}>
            Post a Job
          </NavLink>
        </li>
      </ul>
    </nav>
  )
}
