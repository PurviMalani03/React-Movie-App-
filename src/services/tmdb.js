const token=import.meta.env.VITE_TMDB_TOKEN
const BASE_URL='https://api.themoviedb.org/3'
const headers = { Authorization: `Bearer ${token}` }
export const searchMovies = async (query) => {
    const response = await fetch(`${BASE_URL}/search/movie?query=${encodeURIComponent(query)}`, {headers: headers})
    const data= await response.json()
    return data.results || []
}
export const getSimilarMovies = async(movieTitle)=>{
    const results=await searchMovies(movieTitle)
    if (!results.length) return [];   
    const movieId=results[0].id
    const response = await fetch(`${BASE_URL}/movie/${movieId}/similar`,{headers:headers})
    const data= await response.json()
    return data.results || []
}