import { pgTable, bigint, text } from "drizzle-orm/pg-core";
export const keywords = pgTable("keywords", {
    id: bigint({ mode: "number" }).primaryKey(), // TMDB keyword ID
    name: text("name").notNull(),
});
//# sourceMappingURL=keywords.js.map