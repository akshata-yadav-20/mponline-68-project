import SiteLayout from '../components/SiteLayout'

function AboutUsPage() {
  return (
    <SiteLayout>
      <main className="page-card-wrap">
        <section className="container-lg">
          <div className="glass-panel" style={{padding: '48px 32px', textAlign: 'center'}}>
            <h1 className="page-title text-gradient" style={{fontSize: '3.5rem', marginBottom: '16px'}}>About Us</h1>
            <p className="hero-text" style={{margin: '0 auto 48px'}}>
              LibraryManagement helps schools and libraries manage books and members seamlessly in one unified platform.
            </p>
            
            <div className="feature-row" style={{maxWidth: '800px', margin: '0 auto'}}>
              <article className="feature-card" style={{background: 'rgba(255,255,255,0.02)'}}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--accent-blue)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginBottom: '16px'}}>
                  <circle cx="12" cy="12" r="10"></circle><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path><path d="M2 12h20"></path>
                </svg>
                <h2 style={{color: 'var(--text-primary)', marginBottom: '8px', fontSize: '1.5rem'}}>Our Vision</h2>
                <p style={{color: 'var(--text-secondary)'}}>Build a connected and intelligent library experience for everyone, globally.</p>
              </article>
              
              <article className="feature-card" style={{background: 'rgba(255,255,255,0.02)'}}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--accent-purple)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginBottom: '16px'}}>
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
                <h2 style={{color: 'var(--text-primary)', marginBottom: '8px', fontSize: '1.5rem'}}>Smart Tracking</h2>
                <p style={{color: 'var(--text-secondary)'}}>Track books, students, and librarians efficiently with modern tools.</p>
              </article>
            </div>
          </div>
        </section>
      </main>
    </SiteLayout>
  )
}

export default AboutUsPage