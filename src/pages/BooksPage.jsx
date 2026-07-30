import { Link } from 'react-router-dom'
import { useBooks } from '../context/BooksContext'
import SiteLayout from '../components/SiteLayout'

function BooksPage() {
  const { books } = useBooks()

  return (
    <SiteLayout>
      <main className="books-main">
        <section className="container-lg">
          <header className="page-header">
            <h1 className="page-title">Library Collection</h1>
            <Link to="/books/create" className="btn btn-primary">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
              Add New Book
            </Link>
          </header>

          <div className="books-grid">
            {books.map((book) => (
              <article key={book.isbn} className="book-card glass-panel">
                <div className="book-card-header">
                  <div>
                    <h2 className="book-title">{book.title}</h2>
                    <p className="book-author">by {book.author}</p>
                  </div>
                  <span className="badge" style={{ 
                    background: book.availability === 'Available' ? 'rgba(63, 185, 80, 0.15)' : 'rgba(248, 81, 73, 0.15)',
                    color: book.availability === 'Available' ? 'var(--accent-green)' : 'var(--accent-red)',
                    padding: '4px 8px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 'bold'
                  }}>
                    {book.availability}
                  </span>
                </div>
                
                <div className="book-meta">
                  <span>ISBN: {book.isbn}</span>
                  <span>Published: {book.publishedDate}</span>
                </div>
                
                <div className="book-actions">
                  <Link
                    to={`/books/edit/${encodeURIComponent(book.isbn)}`}
                    state={{ book }}
                    className="btn btn-secondary btn-icon"
                    title="Edit Book"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                  </Link>
                  <button type="button" className="btn btn-danger btn-icon" title="Delete Book">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                  </button>
                  <button type="button" className="btn btn-success" style={{flex: 1}}>
                    Borrow
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </SiteLayout>
  )
}

export default BooksPage
