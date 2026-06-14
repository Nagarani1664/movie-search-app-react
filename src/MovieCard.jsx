import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import "./MovieCard.css"

export default function MovieCard({newMovie}){
    // let MovieInfo={
    //  Title:"The Avengers",
    //  Year: "2012",
    // Poster:
    //        "https://m.media-amazon.com/images/M/MV5BNGE0YTVjNzUtNzJjOS00NGNlLTgxMzctZTY4YTE1Y2Y1ZTU4XkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg",    
    //  Plot :
    //         "Earth's mightiest heroes must come together and learn to fight as a team if they are going to stop the mischievous Loki and his alien army from enslaving humanity." ,
    // imdbRating:"8.0",
    // Genre:"Action, Sci-Fi",
    // }
let newImage =newMovie.Poster == "N/A" ? "https://plus.unsplash.com/premium_photo-1701091956254-8f24ea99a53b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D": newMovie.Poster
    return(
        <div className='movieCard'>
        {/* <h1>Movie Info</h1> */}
         <Card sx={{ maxWidth: 345 }}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image= {newImage}
          alt="green iguana"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
           {newMovie.Title}
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
           Plot of movies is <i>{newMovie.Plot} </i>  
           <br />
           Genre: {newMovie.Genre}  <br />
           Year: {newMovie.Year} <br />
           IMBRating: {newMovie.imdbRating}
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
        </div>

    );
}