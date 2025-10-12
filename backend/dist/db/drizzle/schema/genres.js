import { pgTable, bigint, text } from "drizzle-orm/pg-core";
export const genres = pgTable("genres", {
    id: bigint({ mode: "number" }).primaryKey(), // TMDB genre ID
    name: text("name").notNull(),
});
//# sourceMappingURL=genres.js.map