import { useEffect } from "react";
import { useState }  from "react";
import {searchMovies, getSimilarMovies} from '../services/tmdb';
import { parseQuery } from '../utils/keywordParser'

export const useMovieSearch =()=>{
    const [movies, setMovies] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError]=useState(null);
    const search= async(input)=>{
        
        setIsLoading(true);
        setError(null);
    
        try{
           const intent=parseQuery(input)
        let results
        if(intent.type=='similar'){
          results = await  getSimilarMovies(intent.movieTitle)
        } 
        else if(intent.type=='mood'){
        }
        else{
            results=await searchMovies(intent.query) 
            }
            setMovies(results);
        }
        catch(err) {
    setError('Something went wrong')
  }
  setIsLoading(false);
}
  return {movies, isLoading, error, search}  
}