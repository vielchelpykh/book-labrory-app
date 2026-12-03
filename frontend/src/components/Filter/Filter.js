import { useDispatch, useSelector } from "react-redux"
import { setTitleFilter, setAuthorFilter, selectTitleFilter, selectAuthorFilter } from "../../redux/slices/filterSlice"
import { resetFilters } from "../../redux/slices/filterSlice"
import "./Filter.css"

const Filter = () => {
    const dispatch = useDispatch();
    const titleFilter = useSelector(selectTitleFilter)
    const authorFilter = useSelector(selectAuthorFilter)

    const handleTitleFilterChange = (event) => {
        dispatch(setTitleFilter(event.target.value))
    }

    const handleAuthorFilterChange = (event) => {
        dispatch(setAuthorFilter(event.target.value))
    }

    const handleResetFilters = () => {
        dispatch(resetFilters())
    }

    return (
        <div className="app-block filter">
            <div className="filter-group">
                <input 
                    onChange={handleTitleFilterChange} 
                    value={titleFilter} 
                    type="text"
                    placeholder="Filter by title...">
                </input>
                <input 
                    onChange={handleAuthorFilterChange} 
                    value={authorFilter} 
                    type="text"
                    placeholder="Filter by author...">
                </input>
                <button type="button" onClick={handleResetFilters}>Reset Filters</button>
            </div>
        </div>
    )
}

export default Filter