export interface Movie {
	id: number; // TMDB movie ID
	title: string; // tv.original_name || movie.original_title
	type: "movie" | "tv";
	overview?: string;
	language?: string; // en
	genres?: number[];
	actors?: number[]; // person IDs
	keywords?: number[]; // keyword IDs
	popularity?: number;
	voteAverage?: number; // 0-10
	voteCount?: number;
	releaseDate?: string; // YYYY-MM-DD
}
