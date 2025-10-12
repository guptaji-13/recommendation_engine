import { pgTable, integer, bigint, text, doublePrecision, timestamp, boolean, date, index, } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm/sql/sql";
export const movies = pgTable("movies", {
    id: bigint({ mode: "number" }).primaryKey(), // TMDB movie ID
    title: text("title").notNull(),
    type: text("type").notNull(), // movie or tv
    overview: text("overview"),
    language: text("language"),
    genres: integer("genres")
        .array()
        .default(sql `'{}'::int[]`),
    actors: integer("actors")
        .array()
        .default(sql `'{}'::int[]`),
    keywords: integer("keywords")
        .array()
        .default(sql `'{}'::int[]`),
    popularity: doublePrecision("popularity"),
    voteAverage: doublePrecision("vote_average"),
    voteCount: integer("vote_count"),
    releaseDate: date("release_date"),
}, (table) => [
    index("movies_popularity_idx").on(table.popularity),
    index("movies_genres_idx").using("gin", table.genres),
    index("movies_actors_idx").using("gin", table.actors),
    index("movies_keywords_idx").using("gin", table.keywords),
]);
//# sourceMappingURL=movies.js.map