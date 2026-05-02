import { useState } from "react";
import './AddMovie.css'
import { useMovieSearch } from "../../hooks/useMovieSearch";

export default function AddMovie({ onAddMovie }){
    const [query,setQuery]= useState('')
    const { movies, isLoading, error, search } = useMovieSearch()
    const handleSearch=()=>{
        search(query)
    }
    return(
            <div>
            <button onClick={handleSearch}>Search</button>
            <input value={query} onChange={e => setQuery(e.target.value)}/>
            {isLoading ? <h3>Loading...</h3> : null}
            {movies.map(movie => (
            <div key={movie.id}>
            <p>{movie.title}</p>
            <button onClick={() => onAddMovie(movie)}>Add</button>
            </div>
        ))}
            </div>
        )
        

}
