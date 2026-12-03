import { useState } from "react"
import axios from "axios"
import { useDispatch } from "react-redux"
import { addBook } from "../../redux/slices/bookSlice"
import createBookWithId from "../../utils/createBookWithId"
import booksData from "../../data/books.json"
import "./BookForm.css"

const BookForm = () => {
    const [title, setTitle] = useState("")
    const [author, setAuthor] = useState("")
    const dispatch = useDispatch()

    const handleSubmit = (event) => {
        event.preventDefault()

        if (title && author) {
            dispatch(addBook(createBookWithId({title, author}, "manual")))

            setTitle("")
            setAuthor("")
        }
    }

    const handleAddRandomBook = () => {
        const randomIndex = Math.floor(Math.random() * booksData.length)

        const randomBook = booksData[randomIndex]
        dispatch(addBook(createBookWithId(randomBook, "random")))
    }

    const handleAddRandomBookViaAPI = async () => {
        try {
            const res = await axios.get("http://localhost:4000/random-book")
            if (res?.data && res?.data?.title && res?.data?.author) {
                dispatch(addBook(createBookWithId(res.data, "API")))
            }
        } catch(error) {
            console.log("Error fetching random book", error)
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
                    <label htmlFor="author">Author:</label>
                    <input type="text" id="author" value={author} onChange={(event) => setAuthor(event.target.value)}></input>
                </div>
                <button type="submit">Add Book</button>
                <button type="button" onClick={handleAddRandomBook}>Add Random</button>
                <button type="button" onClick={handleAddRandomBookViaAPI}>Add Random via API</button>
            </form>
        </div>
    )
}

export default BookForm