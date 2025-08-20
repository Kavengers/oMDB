import MovieCard from "@/components/MovieCard";

export async function generateStaticParams() {
  // Only pre-render 3 pages
  return [
    { id: "tt4154664" }, // Captain Marvel
    { id: "tt10857164" }, // Ms. Marvel
    { id: "tt3067038" }, // Marvel One-Shot: Agent Carter
  ];
}

async function getMovie(params: any) {
  const res = await fetch(
    `https://www.omdbapi.com/?i=${(await params).id}&apikey=${process.env.API_KEY}`,
    {
      cache: "force-cache", // SSG behavior
    }
  );
  return res.json();
}

export default async function MoviePage({params}:{params:any} ) {
  const movie = await getMovie(params);

  return (
    <div className="flex justify-center mt-20">
      <MovieCard movie={movie} redirectOnClick={false} />
    </div>
  );
}
