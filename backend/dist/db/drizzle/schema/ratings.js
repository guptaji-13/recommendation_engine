import { pgTable, integer, bigint, uniqueIndex } from "drizzle-orm/pg-core";
export const ratings = pgTable("ratings", {
    movieId: bigint("movie_id", { mode: "number" }).notNull(), // TMDB movie ID
    userId: integer("user_id").notNull(),
    rating: integer("rating").notNull(),
}, (table) => [uniqueIndex("ratings_user_movie_idx").on(table.userId, table.movieId)]);
//# sourceMappingURL=ratings.js.map