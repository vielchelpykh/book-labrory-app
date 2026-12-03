import { useSelector, useDispatch } from "react-redux"
import { BsBookmarkStarFill, BsBookmarkStar }  from "react-icons/bs"
import { deleteBook, toggleFavorite, selectBooks } from "../../redux/slices/bookSlice"
import { selectTitleFilter, selectAuthorFilter, selectOnlyFavoriteFilter } from "../../redux/slices/filterSlice"
import "./BookList.css"

const BookList = () => {
    const books = useSelector(selectBooks)
    const titleFilter = useSelector(selectTitleFilter)
    const authorFilter = useSelector(selectAuthorFilter)
    const onlyFavoriteFilter = useSelector(selectOnlyFavoriteFilter)
    
    const dispatch = useDispatch()

    const handleDeleteBook = (id) => {
        dispatch(deleteBook(id))
    }

    const handleToggleFavorite = (id) => {
        dispatch(toggleFavorite(id))
    }

    const highlightMatch = (text, filter) => {
        if (!filter) return text
        const regex = new RegExp(`(${filter})`, `gi`)
        return text.split(regex).map((substring, index) =>{
            if (substring.toLowerCase() === filter.toLowerCase()) {
                return <span key={index} className="highlight">{substring}</span>
            }
            return substring
        })
    }

    const filteredBooks = books.filter((book) => {
        const matchesTitle = book.title.toLowerCase().includes(titleFilter.toLowerCase())
        const mathesAuthor = book.author.toLowerCase().includes(authorFilter.toLowerCase())
        const mathesFavorite =  onlyFavoriteFilter ? book.isFavorite : true
        return matchesTitle && mathesAuthor && mathesFavorite
    })

    return (
        <div className="app-block book-list">
            <h2>Book List</h2>
            {filteredBooks.length === 0 ? (
                <p>No books available</p>
            ) : (
                <ul>
                    {filteredBooks.map((book, ind) => <li key={book.id}>
                        <div className="book-info">
                            {++ind}. {highlightMatch(book.title, titleFilter)} by <strong>{highlightMatch(book.author, authorFilter)}</strong> ({book.source})
                        </div>
                        <div className="book-actions">
                            <span onClick={() => handleToggleFavorite(book.id)}>
                            {book.isFavorite ? <BsBookmarkStarFill className="star-icon" /> : <BsBookmarkStar className="star-icon"/>}
                            </span>
                            <button onClick={() => handleDeleteBook(book.id)}>Delete</button>
                        </div>
                    </li>)}
                </ul>
            )}
        </div>
    )
}

export default BookList