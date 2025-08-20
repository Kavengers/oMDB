export type Movie = {
    Title: string;
    Year: string;
    imdbID: string;
    Type: string;
    Poster: string;
}

export type User = {
  gender: string;
  name: {
    title: string;
    first: string;
    last: string;
  };
};