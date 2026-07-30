import { Link, useLocation, useParams } from 'react-router-dom'
import SiteLayout from '../components/SiteLayout'

function toDateInputValue(value) {
  if (!value) return '2026-07-13'
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value

  const [month, day, year] = value.split('/')
  if (!month || !day || !year) return '2026-07-13'

  return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`
}

function EditBookPage() {
  const location = useLocation()
  const { isbn } = useParams()
  const book = location.state?.book

  const titleValue = book?.title ?? 'jquery'
  const authorValue = book?.author ?? 'hunt'
  const isbnValue = book?.isbn ?? decodeURIComponent(isbn ?? '888-0201616224')
  const publishedDateValue = toDateInputValue(book?.publishedDate ?? '07/13/2026')

  return (
    <SiteLayout>
      <main className="create-main">
        <div className="form-container">
          <div className="glass-panel" style={{padding: '32px'}}>
            <h1 className="page-title" style={{fontSize: '2rem', marginBottom: '24px'}}>Edit Book</h1>
            
            <form onSubmit={(event) => event.preventDefault()}>
              <div className="form-group">
                <label htmlFor="editTitle" className="form-label">Title</label>
                <input id="editTitle" type="text" defaultValue={titleValue} className="form-control" />
              </div>

              <div className="form-group">
                <label htmlFor="editAuthor" className="form-label">Author</label>
                <input id="editAuthor" type="text" defaultValue={authorValue} className="form-control" />
              </div>

              <div className="form-group">
                <label htmlFor="editIsbn" className="form-label">ISBN</label>
                <input id="editIsbn" type="text" defaultValue={isbnValue} className="form-control" />
              </div>

              <div className="form-group">
                <label htmlFor="editPublishedDate" className="form-label">Published Date</label>
                <input id="editPublishedDate" type="date" defaultValue={publishedDateValue} className="form-control" />
              </div>

              <div className="form-actions">
                <Link to="/books" className="btn btn-secondary">
                  Cancel
                </Link>
                <button type="submit" className="btn btn-primary">
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </SiteLayout>
  )
}

export default EditBookPage
