import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import "./SearchBox.css"

import { useEffect, useState } from 'react';

export default function SearchBox({updateMovie}){
    let [movie,setMovie]=useState("");
    let [err,setErr]=useState(false);
    let [loading,setLoading]=useState(false);
    function handleChangeMovie(event){
       setMovie(event.target.value);
    }
   
    // let API_URL="https://www.omdbapi.com/?t=Avengers&apikey=61f97d56";

    const API_URL="https://www.omdbapi.com/";
    const API_KEY="61f97d56";
    let getData= async ()=>{
       let response= await fetch(`${API_URL}?t=${movie}&apikey=${API_KEY}`);
       let jsonresponse=await response.json();
       console.log(jsonresponse);
       
       if (jsonresponse.Response === "False") {
            throw new Error("Movie not found"); 
        }
       let result= {
            Title:jsonresponse.Title,
            Year: jsonresponse.Year,
            Poster: jsonresponse.Poster,
            Plot: jsonresponse.Plot,
            imdbRating: jsonresponse.imdbRating,
            Genre: jsonresponse.Genre,
            }
            console.log(result);
            return result;
    }
   
    let handleSubmit=async (event)=>{
           event.preventDefault();
           setLoading(true);
           try{
           let movienew= await getData();
          setErr(false);
           console.log(movienew);
           updateMovie(movienew);
           }
           catch(err){
            setErr(true);
           }
           finally{
            setLoading(false);
           }
           
    }
    return(
        <form onSubmit={handleSubmit}>
            <div className='searchBox'>
                  <h1>MovieApp</h1>
              <TextField id="movie" label="movie" variant="outlined" placeholder='enter movie' value={movie} onChange={handleChangeMovie}  />
               <br />
               <br />
               <Button variant="contained" type='submit'>Search</Button>
               {err && <p style={{backgroundColor:"red"}}>Movie not found</p>}
               {loading && <CircularProgress aria-label="Loading…" />}
            </div>
        </form>
    );
}