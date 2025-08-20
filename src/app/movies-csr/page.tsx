"use client";

import { Movie } from "@/common/types"
import MovieCard from "@/components/MovieCard"
import { useEffect, useState } from "react";

const MoviesCSR = () => {
    const [movies,setMovies] = useState<Movie[] | null>(null);
    const [loading,setLoading] = useState(true);
    const [error,setError] = useState<string | null>(null);

    const getMovies = async () => {
        const response = await fetch(`https://www.omdbapi.com/?apikey=${process.env.API_KEY}&s=stranger%20things`,{
            cache:'no-store'
        });

        if(!response.ok) {
            setError("API Failed");
            return;
        }

        const data: Record<string,Movie[]> = await response.json();
        setMovies(data.Search);
        setLoading(false);
    }

    useEffect(()=>{
        getMovies();
    },[])

    return (
        <div className="m-20">
            {loading && "Loading..."}
            {movies && (
                <div className="grid grid-cols-5 gap-20">
                {movies.map((movie)=>{
                    return (<MovieCard key={movie.imdbID} movie={movie}/>)
                })}
                </div>
            )}
        </div>
    )
}

export default MoviesCSR;
