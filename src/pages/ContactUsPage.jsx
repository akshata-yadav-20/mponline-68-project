import SiteLayout from '../components/SiteLayout'

function ContactUsPage() {
  return (
    <SiteLayout>
      <main className="page-card-wrap">
        <section className="container-lg">
          <div className="glass-panel" style={{padding: '48px 32px', textAlign: 'center'}}>
            <h1 className="page-title text-gradient" style={{fontSize: '3.5rem', marginBottom: '16px'}}>Contact Us</h1>
            <p className="hero-text" style={{margin: '0 auto 48px'}}>
              Need help or want to request a feature? Reach out to our dedicated support team.
            </p>
            
            <div className="feature-row" style={{maxWidth: '900px', margin: '0 auto'}}>
              <div className="feature-card" style={{background: 'rgba(255,255,255,0.02)', padding: '32px 24px'}}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--accent-green)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginBottom: '16px'}}>
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline>
                </svg>
                <h2 style={{fontSize: '1.25rem', marginBottom: '8px'}}>Email</h2>
                <p style={{color: 'var(--text-muted)'}}>support@library.com</p>
              </div>
              
              <div className="feature-card" style={{background: 'rgba(255,255,255,0.02)', padding: '32px 24px'}}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--accent-blue)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginBottom: '16px'}}>
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
                <h2 style={{fontSize: '1.25rem', marginBottom: '8px'}}>Phone</h2>
                <p style={{color: 'var(--text-muted)'}}>+91 555-0150</p>
              </div>
              
              <div className="feature-card" style={{background: 'rgba(255,255,255,0.02)', padding: '32px 24px'}}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--accent-purple)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginBottom: '16px'}}>
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle>
                </svg>
                <h2 style={{fontSize: '1.25rem', marginBottom: '8px'}}>Address</h2>
                <p style={{color: 'var(--text-muted)'}}>Main Library Desk</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </SiteLayout>
  )
}

export default ContactUsPage