import { pgTable, serial, integer, text, doublePrecision, timestamp, index, } from "drizzle-orm/pg-core";
export const userEvents = pgTable("user_events", {
    id: serial("id").primaryKey(),
    userId: integer("user_id").notNull(),
    movieId: integer("movie_id").notNull(),
    eventType: text("event_type").notNull(), // VIEWED, LIKED, WATCHLIST, etc.
    createdAt: timestamp("created_at").defaultNow(),
}, (table) => [
    index("user_events_movie_id_idx").on(table.movieId),
    index("user_events_user_id_created_at_idx").on(table.userId, table.createdAt),
]);
//# sourceMappingURL=userEvents.js.map