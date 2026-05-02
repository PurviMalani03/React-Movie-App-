//import  {useState} from "react";
//import './Room.css';
//export default function Room({room,username,onAddMovie,onLeave}){
        //const [view,setView] = useState('list');
      //if (view === 'add') {
  //return (
    //<div>
      //<h2>Add Movie</h2>
      //<input
        //placeholder="Enter movie name"
        //onKeyDown={(e) => {
          //if (e.key === "Enter") {
           // onAddMovie({ title: e.target.value });
        
            //setView('list');
          //}
        //}}
      //>
      //<button onClick={() => setView('list')}>Back</button>
    //</div>
  //);
//}
        //if (view === 'feeling') {
  //return (
    //<div>
      //<h2>Search Movies</h2>
      //<input placeholder="e.g. romantic comedy" />
      //<button>Search</button>
      //<button onClick={() => setView('list')}>Back</button>
   // </div>
  //);
//}


        //return(
  
          // <div>
               // <h2>{room.code}</h2>
                //<button onClick={()=>setView('feeling')}>Search Movies</button>
                //<button onClick={()=>setView('add')}>Add to the List</button>
                //<button onClick={onLeave}>Leave Room</button>
                //<h3>Saved Movies</h3>

                //{room?.movies?.length === 0 && <p>No movies yet</p>}

                //<ul>
                //{room?.movies?.map((movie, index) => (
                    //<li key={index}>{movie.title || movie}</li>
                //))}
                //</ul>
            //</div>
        //)
       //}
       import { useState, useEffect } from "react";
        import "./Room.css";
        import { GENRES, LANGUAGES } from "../../constants/filters";
        import { searchMovies } from "../../services/tmdb";
        import { parseQuery } from "../../utils/keywordParser";
import { getSimilarMovies } from "../../services/tmdb";

export default function Room({ room, username, onAddMovie, onLeave, onRemoveMovie }) {
  const [view, setView] = useState("list");
  const [movie, setMovie] = useState("");
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [smartResults, setSmartResults] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState("");
const [selectedLang, setSelectedLang] = useState("");

  // 🔹 ADD MOVIE VIEW
  if (view === "add") {
  const handleSearch = async () => {
    setLoading(true);
    const movies = await searchMovies(query);
    setResults(movies);
    setLoading(false);
  };

  return (
    <div className="add-movie-container">
      <h2 className="add-movie-title">Add Movie</h2>

      <input
        className="search-input"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search movie..."
      />

      <button className="search-button" onClick={handleSearch}>Search</button>

      {loading && <p className="loading">Loading...</p>}

      <ul className="results-list">
        {results.map((movie) => (
          <li className="movie-item" key={movie.id}>
            <p className="movie-title">{movie.title}</p>

            {movie.poster_path && (
              <img
                className="movie-poster"
                src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}
                alt={movie.title}
              />
            )}

            <button className="movie-button" onClick={() => onAddMovie(movie)}>
              Add
            </button>
          </li>
        ))}
      </ul>

      <button className="room-button secondary" onClick={() => setView("list")}>Back</button>
    </div>
  );
}
  // 🔹 SEARCH VIEW (API will come later)
  
  if (view === "feeling") {
  const handleSmartSearch = async () => {
    // 🔥 PRIORITY: dropdown filters
if (selectedGenre || selectedLang) {
  let filtered = room?.movies || [];

  if (selectedGenre) {
    filtered = filtered.filter((m) =>
      m.genre_ids?.includes(Number(selectedGenre))
    );
  }

  if (selectedLang) {
    filtered = filtered.filter(
      (m) => m.original_language === selectedLang
    );
  }

  setSmartResults(filtered);
  return;
}
    const parsed = parseQuery(query);

    // 🔹 SIMILAR MOVIES (API)
    if (parsed.type === "similar") {
      const recs = await getSimilarMovies(parsed.movieTitle);
      setSmartResults(recs);
      return;
    }

    // 🔹 MOOD (filter from saved list)
    if (parsed.type === "mood") {
      const filtered = room?.movies?.filter((movie) =>
        parsed.mood.genres.some((g) =>
          movie.genre_ids?.includes(g)
        )
      );
      setSmartResults(filtered);
      return;
    }

    // 🔹 GENRE + LANGUAGE FILTER
    if (parsed.type === "filter") {
      let filtered = room?.movies;

      if (parsed.genres.length) {
        filtered = filtered.filter((m) =>
          parsed.genres.some((g) =>
            m.genre_ids?.includes(g)
          )
        );
      }

      if (parsed.language) {
        filtered = filtered.filter(
          (m) => m.original_language === parsed.language
        );
      }

      setSmartResults(filtered);
      return;
    }

    // 🔹 NORMAL SEARCH (saved list)
    if (parsed.type === "search") {
      const filtered = room?.movies?.filter((movie) =>
        movie.title?.toLowerCase().includes(parsed.query)
      );

      setSmartResults(filtered);
    }
  };

  return (
    <div className="smart-search-container">
      <h2 className="smart-search-title">Smart Search</h2>

      <input
        className="search-input"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="e.g. funny movies, movies like sanju"
      />
      <div className="filters">
        <select className="filter-select" onChange={(e) => setSelectedGenre(e.target.value)}>
          <option value="">All Genres</option>
          {GENRES.map((g) => (
            <option key={g.id} value={g.id}>
              {g.name}
            </option>
          ))}
        </select>

        <select className="filter-select" onChange={(e) => setSelectedLang(e.target.value)}>
          <option value="">All Languages</option>
          {LANGUAGES.map((l) => (
            <option key={l.code} value={l.code}>
              {l.name}
            </option>
          ))}
        </select>
      </div>
      <button className="search-button" onClick={handleSmartSearch}>
        Search
      </button>

      <ul className="smart-results-list">
        {smartResults?.map((movie, index) => (
          <li className="movie-item" key={movie.id || index}>
            
            {movie.poster_path && (
              <img
                className="movie-poster"
                src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}
                alt={movie.title}
              />
            )}

            <p className="movie-title">{movie.title}</p>

            <button className="movie-button" onClick={() => onAddMovie(movie)}>
              Add
            </button>
          </li>
        ))}
      </ul>

      <button className="room-button secondary" onClick={() => setView("list")}>
        Back
      </button>
    </div>
  );
}
  // 🔹 MAIN ROOM VIEW
  return (
    <div className="room-container">
      <div className="room-header">
        <h2 className="room-title">Room Code: {room?.code}</h2>
        <p className="room-user">User: {username}</p>
      </div>

      <div className="room-actions">
        <button className="room-button" onClick={() => setView("feeling")}>Search Movies</button>
        <button className="room-button" onClick={() => setView("add")}>Add to the List</button>
        <button className="room-button danger" onClick={onLeave}>Leave Room</button>
      </div>

      <div className="movies-section">
        <h3 className="movies-title">Saved Movies</h3>

        {room?.movies?.length === 0 && <p className="no-movies">No movies yet</p>}

        <ul className="movies-list">
          {room?.movies?.map((movie, index) => (
            <li className="movie-item" key={index}>
              
              {movie.poster_path && (
                <img
                  className="movie-poster"
                  src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}
                  alt={movie.title}
                />
              )}

              <p className="movie-title">{movie.title || movie}</p>
              <button className="movie-button delete" onClick={() => onRemoveMovie(index)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}