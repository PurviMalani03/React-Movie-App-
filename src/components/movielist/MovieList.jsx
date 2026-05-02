import './MovieList.css';
export default function MovieList({movies}) {
return(
    <div>
        {movies.map(movie => (
                    <div key={movie.id}>
                    <p>{movie.title}</p>
                    <p>{movie.vote_average}</p>
                </div>
                ))}


    </div>
)
}