export interface Movie {
    id: number;
    title: string;
    type: "movie" | "tv";
    overview?: string;
    language?: string;
    genres?: number[];
    actors?: number[];
    keywords?: number[];
    popularity?: number;
    voteAverage?: number;
    voteCount?: number;
    releaseDate?: string;
}
//# sourceMappingURL=movies.model.d.ts.map