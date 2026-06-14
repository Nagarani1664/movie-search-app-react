import { useState } from "react"
import MovieCard from "./MovieCard"
import SearchBox from "./SearchBox"
export default function MovieApp() {
  let [newMovie,setNewMovie]=useState({
     Title:"The Avengers",
     Year: "2012",
    Poster:
           "https://m.media-amazon.com/images/M/MV5BNGE0YTVjNzUtNzJjOS00NGNlLTgxMzctZTY4YTE1Y2Y1ZTU4XkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg",    
     Plot :
            "Earth's mightiest heroes must come together and learn to fight as a team if they are going to stop the mischievous Loki and his alien army from enslaving humanity." ,
    imdbRating:"8.0",
    Genre:"Action, Sci-Fi",
  }
    );

  console.log("MovieApp is rendering");
  function updateMovie(movienew){
      
      setNewMovie(movienew)
      console.log("updated")
  }

  return (
    <>
    <SearchBox updateMovie={updateMovie}/>
    <MovieCard newMovie={newMovie}/>
    </>
  )
}