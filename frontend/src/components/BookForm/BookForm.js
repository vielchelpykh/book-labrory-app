import { useState } from "react"
import "./BookForm.css"

const BookForm = () => {
    const [title, setTitle] = useState("")
    const [author, setAuthor] = useState("")

    const handleSubmit = (event) => {
        event.preventDefault()

        if (title && author) {
            console.log(title, author)
            setTitle("")
            setAuthor("")
        }
    }

    return (
        <div className="app-block book-form">
            <h2>Add a New Book</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="title">Title:</label>
                    <input type="text" id="title" value={title} onChange={(event) => setTitle(event.target.value)}></input>
                </div>
                <div>
                    <label htmlFor="author">Title:</label>
                    <input type="text" id="author" value={author} onChange={(event) => setAuthor(event.target.value)}></input>
                </div>
                <button type="submit">Add Book</button>
            </form>
        </div>
    )
}

export default BookForm