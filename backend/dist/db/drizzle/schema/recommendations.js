import { pgTable, serial, integer, bigint, doublePrecision, text, timestamp, index, } from "drizzle-orm/pg-core";
export const recommendations = pgTable("recommendations", {
    id: serial("id").primaryKey(),
    userId: integer("user_id").notNull(),
    movieId: bigint({ mode: "number" }).notNull(),
    score: doublePrecision("score").notNull(), // ranking score from ML model
    reason: text("reason"), // optional explanation
    createdAt: timestamp("created_at").defaultNow(),
    expiresAt: timestamp("expires_at"), // optional TTL
}, (table) => [index("recommendations_user_id_score_idx").on(table.userId, table.score.desc())]);
// Index suggestion: (userId, score DESC) for fast top-N retrieval
//# sourceMappingURL=recommendations.js.map