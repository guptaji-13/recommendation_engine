import { pgTable, bigint, text } from "drizzle-orm/pg-core";
export const actors = pgTable("actors", {
    id: bigint({ mode: "number" }).primaryKey(), // TMDB people ID
    name: text("name").notNull(),
});
//# sourceMappingURL=actors.js.map