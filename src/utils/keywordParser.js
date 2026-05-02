//import {MOODS} from './src./constants/filters'
// export const parseQuery= (input)=>{ 
//     const query= input.toLowerCase()
//     const similarKeywords=['movies like' , 'similar to' , 'something like' , 'more like' ]
//     const isSimilar= similarKeywords.some(keyword=> query.includes(keyword))
//     const matchedKeyword = similarKeywords.find(keyword => query.includes(keyword)) 
//     const movieTitle= query.replace(matchedKeyword,'').trim()
//     if(isSimilar) {
//   return {
//     type: 'similar',
//     movieTitle: movieTitle
//   }
// }
//     const matchedMood= MOODS.find(MOOD=> query.includes(MOOD.name))
//     if(matchedMood) {
//   return {
//     type: 'mood',
//     mood: matchedMood
//   }
// }
//   return{
//     type: 'search',
//     query: query
//   } 
// //}
import { MOODS, GENRES, LANGUAGES } from "../constants/filters";

export const parseQuery = (input) => {
  const query = input.toLowerCase();

  const similarKeywords = [
    "movies like",
    "similar to",
    "something like",
    "more like"
  ];

  const matchedKeyword = similarKeywords.find((k) =>
    query.includes(k)
  );

  // 🔹 SIMILAR MOVIES
  if (matchedKeyword) {
    const movieTitle = query.replace(matchedKeyword, "").trim();

    return {
      type: "similar",
      movieTitle
    };
  }

  // 🔹 MOOD
  const matchedMood = MOODS.find((m) =>
    query.includes(m.name.toLowerCase())
  );

  if (matchedMood) {
    return {
      type: "mood",
      mood: matchedMood
    };
  }

  // 🔹 GENRE + LANGUAGE FILTER
  const matchedGenres = GENRES.filter((g) =>
    query.includes(g.name.toLowerCase())
  );

  const matchedLanguage = LANGUAGES.find((l) =>
    query.includes(l.name.toLowerCase())
  );

  if (matchedGenres.length || matchedLanguage) {
    return {
      type: "filter",
      genres: matchedGenres.map((g) => g.id),
      language: matchedLanguage?.code || null
    };
  }

  // 🔹 NORMAL SEARCH
  return {
    type: "search",
    query
  };
};