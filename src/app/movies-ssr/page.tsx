import { Movie } from "@/common/types"
import MovieCard from "@/components/MovieCard"

const MoviesSSR = async () => {
    const response = await fetch(`https://www.omdbapi.com/?apikey=${process.env.API_KEY}&s=Marvel`,{
        cache:'no-store'
    })

    if(!response.ok) {
        return (<div className="container">API Request Failed</div>)
    }

    const movies: Record<string,Movie[]> = await response.json();

    return (
        <div className="m-20">
            <div className="grid grid-cols-5 gap-20">
                {movies && movies.Search.map((movie)=>{
                    return (<MovieCard key={movie.imdbID} movie={movie}/>)
                })}
            </div>
        </div>
    )
}

export default MoviesSSR;
