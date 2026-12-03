import { useDispatch, useSelector } from "react-redux"
import { 
    setTitleFilter,
    setAuthorFilter,
    setOnlyFavoriteFilter, 
    selectTitleFilter, 
    selectAuthorFilter, 
    selectOnlyFavoriteFilter 
} from "../../redux/slices/filterSlice"
import { resetFilters } from "../../redux/slices/filterSlice"
import "./Filter.css"

const Filter = () => {
    const dispatch = useDispatch();
    const titleFilter = useSelector(selectTitleFilter)
    const authorFilter = useSelector(selectAuthorFilter)
    const onlyFavoriteFilter = useSelector(selectOnlyFavoriteFilter)

    const handleTitleFilterChange = (event) => {
        dispatch(setTitleFilter(event.target.value))
    }

    const handleAuthorFilterChange = (event) => {
        dispatch(setAuthorFilter(event.target.value))
    }

    const handleResetFilters = () => {
        dispatch(resetFilters())
    }

    const handleOnlyFavoriteFilterChange = () => {
        dispatch(setOnlyFavoriteFilter())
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
            </div>
            <div className="filter-group">
                <input 
                    onChange={handleAuthorFilterChange} 
                    value={authorFilter} 
                    type="text"
                    placeholder="Filter by author...">
                </input>
            </div>
            <div className="filter-group">
                <label>
                    <input type="checkbox" checked={onlyFavoriteFilter} onChange={handleOnlyFavoriteFilterChange}></input>
                    Only Favorite
                </label>
            </div>
            <button type="button" onClick={handleResetFilters}>Reset Filters</button>
            
        </div>
    )
}

export default Filter