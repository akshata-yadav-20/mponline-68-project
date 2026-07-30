import { Link } from 'react-router-dom'
import { useAdmin } from '../context/AdminContext'
import SiteLayout from '../components/SiteLayout'

function AdminDashboardPage() {
  const { students, librarians } = useAdmin()

  return (
    <SiteLayout>
      <main className="admin-main">
        <section className="container-lg">
          <header className="page-header">
            <div>
              <p className="text-gradient font-bold" style={{textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '8px'}}>Workspace</p>
              <h1 className="page-title">Admin Dashboard</h1>
            </div>
          </header>

          <div className="admin-stats-grid">
            <article className="admin-stat-card glass-panel">
              <strong className="admin-stat-value">{students.length}</strong>
              <span className="admin-stat-label">Registered Students</span>
              <div className="mt-4" style={{marginTop: '24px'}}>
                <Link to="/admin/students/create" className="btn btn-primary">
                  + Add Student
                </Link>
              </div>
            </article>

            <article className="admin-stat-card glass-panel" style={{'--gradient-primary': 'var(--gradient-success)'}}>
              <strong className="admin-stat-value">{librarians.length}</strong>
              <span className="admin-stat-label">Active Librarians</span>
              <div className="mt-4" style={{marginTop: '24px'}}>
                <Link to="/admin/librarians/create" className="btn btn-success">
                  + Add Librarian
                </Link>
              </div>
            </article>
          </div>

          <div className="admin-list-grid">
            <section className="admin-list-card glass-panel">
              <div className="admin-list-header">
                <h2>Recent Students</h2>
                <Link to="/admin/students/create" className="text-gradient">View All</Link>
              </div>
              <ul className="admin-list">
                {students.map((student) => (
                  <li key={student.studentId}>
                    <div className="admin-list-info">
                      <span className="admin-list-name">{student.fullName}</span>
                      <span className="admin-list-sub">{student.department}</span>
                    </div>
                    <span className="admin-list-sub">#{student.studentId}</span>
                  </li>
                ))}
                {students.length === 0 && <li className="text-muted text-center justify-center py-4" style={{padding: '24px 0', border: 'none', background: 'transparent'}}>No students found.</li>}
              </ul>
            </section>

            <section className="admin-list-card glass-panel">
              <div className="admin-list-header">
                <h2>Librarian Staff</h2>
                <Link to="/admin/librarians/create" className="text-gradient" style={{'--gradient-primary': 'var(--gradient-success)'}}>View All</Link>
              </div>
              <ul className="admin-list">
                {librarians.map((librarian) => (
                  <li key={librarian.employeeId}>
                    <div className="admin-list-info">
                      <span className="admin-list-name">{librarian.fullName}</span>
                      <span className="admin-list-sub">{librarian.branch}</span>
                    </div>
                    <span className="admin-list-sub">#{librarian.employeeId}</span>
                  </li>
                ))}
                {librarians.length === 0 && <li className="text-muted text-center justify-center py-4" style={{padding: '24px 0', border: 'none', background: 'transparent'}}>No librarians found.</li>}
              </ul>
            </section>
          </div>
        </section>
      </main>
    </SiteLayout>
  )
}

export default AdminDashboardPage