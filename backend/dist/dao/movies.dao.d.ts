import type { Movie } from "../models/movies.model.js";
export declare class MovieDAO {
    static addMovie(movie: Movie): Promise<Movie | null>;
    static getMovieById(id: number): Promise<{
        id: number;
        title: string;
        type: string;
        overview: string | null;
        language: string | null;
        genres: number[] | null;
        actors: number[] | null;
        keywords: number[] | null;
        popularity: number | null;
        voteAverage: number | null;
        voteCount: number | null;
        releaseDate: string | null;
    }[]>;
    static getAllMovies(limit?: number): Promise<{
        id: number;
        title: string;
        type: string;
        overview: string | null;
        language: string | null;
        genres: number[] | null;
        actors: number[] | null;
        keywords: number[] | null;
        popularity: number | null;
        voteAverage: number | null;
        voteCount: number | null;
        releaseDate: string | null;
    }[]>;
}
//# sourceMappingURL=movies.dao.d.ts.map