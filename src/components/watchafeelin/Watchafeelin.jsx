import { useState} from "react";
import './Watchafeelin.css';
import {GENRES,MOODS,LANGUAGES} from '../../constants/filters';
export default function Watchafeelin({movies}){
    const [selectedGenre, setSelectedGenre]= useState('');
    const [selectedLanguage, setSelectedLanguage]= useState('');
    const [selectedMood, setSelectedMood]= useState('');
    const [results,setResults]=useState([]);
    const handleSubmit=()=>{
        const recommendations= getRecommendations()
        setResults(recommendations);
    
}
    const getRecommendations=()=>{
        const filtered = movies.filter(movie => {
            if(selectedGenre && !movie.genre_ids.includes(Number(selectedGenre))) {
             return false
        }
        if(selectedLanguage && movie.original_language !== selectedLanguage) {
            return false
        }
        if(selectedMood) {
            const mood = MOODS.find(m => m.name === selectedMood)
            if(mood && !mood.genres.some(g => movie.genre_ids.includes(g))) {
                    return false
             }
        }
        return true
            })
            return filtered
        }
        return(
            <div>
                <select value={selectedGenre} onChange={e => setSelectedGenre(e.target.value)}>
                    <option value=''>All Genres</option>
                    {GENRES.map(genre => (
                    <option key={genre.id} value={genre.id}>{genre.name}</option>
                    ))}
                </select>
                
                <select value={selectedLanguage} onChange={e => setSelectedLanguage(e.target.value)}>
                    <option value=''>All LANGUAGES</option>
                    {LANGUAGES.map(language => (
                    <option key={language.code} value={language.code}>{language.name}</option>
                    ))}
                </select>
                
                <select value={selectedMood} onChange={e => setSelectedMood(e.target.value)}>
                    <option value=''>All MOODS</option>
                    {MOODS.map(mood => (
                    <option key={mood.name} value={mood.name}>{mood.name}</option>
                    ))}
                </select>
                <button onClick={handleSubmit}>Find Movies</button>
                {results.map(movie => (
                    <div key={movie.id}>
                    <p>{movie.title}</p>
                    
                </div>
                ))}


            </div>
        )
}
