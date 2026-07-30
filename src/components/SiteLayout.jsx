import { NavLink } from 'react-router-dom'

function SiteLayout({ children }) {
  return (
    <div className="site-shell">
      <nav className="site-navbar">
        <div className="nav-container">
          <NavLink className="navbar-brand" to="/">
            <span className="brand-chip" aria-hidden="true"></span>
            Library
          </NavLink>

          <ul className="navbar-nav">
            <li className="nav-item">
              <NavLink className="nav-link" to="/">
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/admin">
                Admin
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/books">
                Books
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/about-us">
                About
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/contact-us">
                Contact
              </NavLink>
            </li>
          </ul>
        </div>
      </nav>

      {children}
    </div>
  )
}

export default SiteLayout