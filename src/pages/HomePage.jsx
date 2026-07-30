import { Link } from 'react-router-dom'
import SiteLayout from '../components/SiteLayout'

function HomePage() {
  return (
    <SiteLayout>
      <main className="home-main">
        <section className="hero-wrap">
          <h1 className="hero-title">
            <span className="text-gradient">Next-Gen</span> Library Management
          </h1>
          <p className="hero-text">Experience a seamless and beautiful way to manage your library's books, students, and borrow records.</p>

          <div className="feature-row">
            <article className="feature-card glass-panel">
              <div className="flex flex-col items-center gap-4">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="url(#gradient1)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <defs>
                    <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="var(--accent-blue)" />
                      <stop offset="100%" stopColor="var(--accent-purple)" />
                    </linearGradient>
                  </defs>
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="3" y1="9" x2="21" y2="9"></line>
                  <line x1="9" y1="21" x2="9" y2="9"></line>
                </svg>
                <h2>Admin Dashboard</h2>
                <p>Manage students and librarians from a powerful, centralized workspace.</p>
                <Link to="/admin" className="btn btn-primary">
                  Open Dashboard
                </Link>
              </div>
            </article>

            <article className="feature-card glass-panel">
              <div className="flex flex-col items-center gap-4">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="url(#gradient2)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <defs>
                    <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="var(--accent-green)" />
                      <stop offset="100%" stopColor="#2b7a37" />
                    </linearGradient>
                  </defs>
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
                  <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
                </svg>
                <h2>Book Collection</h2>
                <p>View, add, edit, and manage the library's entire book collection with ease.</p>
                <Link to="/books" className="btn btn-secondary">
                  Manage Books
                </Link>
              </div>
            </article>
          </div>
        </section>
      </main>

      <footer className="home-footer">
        <p>© 2026 Library Management System. Designed for the future.</p>
      </footer>
    </SiteLayout>
  )
}

export default HomePage
