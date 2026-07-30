import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useBooks } from '../context/BooksContext'
import SiteLayout from '../components/SiteLayout'

function AddBookPage() {
  const navigate = useNavigate()
  const { addBook, books } = useBooks()
  const [title, setTitle] = useState('jquery')
  const [author, setAuthor] = useState('')
  const [isbn, setIsbn] = useState('')
  const [publishedDate, setPublishedDate] = useState('')
  const [errors, setErrors] = useState({})

  const handleSubmit = (event) => {
    event.preventDefault()

    const nextErrors = {}
    if (!title.trim()) nextErrors.title = 'The Title field is required.'
    if (!author.trim()) nextErrors.author = 'The Author field is required.'
    if (!isbn.trim()) nextErrors.isbn = 'The ISBN field is required.'
    if (!publishedDate) nextErrors.publishedDate = 'The Published Date field is required.'

    const isbnExists = books.some((book) => book.isbn.toLowerCase() === isbn.trim().toLowerCase())
    if (isbnExists) nextErrors.isbn = 'A book with this ISBN already exists.'

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    addBook({
      title: title.trim(),
      author: author.trim(),
      isbn: isbn.trim(),
      publishedDate,
      availability: 'Available',
    })

    navigate('/books')
  }

  return (
    <SiteLayout>
      <main className="create-main">
        <div className="form-container">
          <div className="glass-panel" style={{padding: '32px'}}>
            <h1 className="page-title" style={{fontSize: '2rem', marginBottom: '24px'}}>Add New Book</h1>
            
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="title" className="form-label">Title</label>
                <input
                  id="title"
                  type="text"
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  className="form-control"
                />
                <div className={errors.title ? 'invalid-demo' : 'invalid-demo invalid-demo-hidden'}>
                  {errors.title ?? 'The Title field is required.'}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="author" className="form-label">Author</label>
                <input
                  id="author"
                  type="text"
                  placeholder="Enter author's name"
                  value={author}
                  onChange={(event) => setAuthor(event.target.value)}
                  className="form-control"
                />
                <div className={errors.author ? 'invalid-demo' : 'invalid-demo invalid-demo-hidden'}>
                  {errors.author ?? 'The Author field is required.'}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="isbn" className="form-label">ISBN</label>
                <input
                  id="isbn"
                  type="text"
                  placeholder="e.g. 978-1234567890"
                  value={isbn}
                  onChange={(event) => setIsbn(event.target.value)}
                  className="form-control"
                />
                <div className={errors.isbn ? 'invalid-demo' : 'invalid-demo invalid-demo-hidden'}>
                  {errors.isbn ?? 'The ISBN field is required.'}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="publishedDate" className="form-label">Published Date</label>
                <input
                  id="publishedDate"
                  type="date"
                  value={publishedDate}
                  onChange={(event) => setPublishedDate(event.target.value)}
                  className="form-control"
                />
                <div className={errors.publishedDate ? 'invalid-demo' : 'invalid-demo invalid-demo-hidden'}>
                  {errors.publishedDate ?? 'The Published Date field is required.'}
                </div>
              </div>

              <div className="form-actions">
                <Link to="/books" className="btn btn-secondary">
                  Cancel
                </Link>
                <button type="submit" className="btn btn-primary">
                  Add Book
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </SiteLayout>
  )
}

export default AddBookPage
