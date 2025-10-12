import { pgTable, serial, text, timestamp, jsonb, uniqueIndex } from "drizzle-orm/pg-core";
export const users = pgTable("users", {
    id: serial("id").primaryKey(),
    externalId: text("external_id").notNull(),
    provider: text("provider").default("local"), // e.g., google, facebook, local
    email: text("email"),
    metadata: jsonb("metadata"), // optional: age, location, preferences
    createdAt: timestamp("created_at").defaultNow(),
    lastActiveAt: timestamp("last_active_at"),
}, (table) => [uniqueIndex("users_external_provider_idx").on(table.externalId, table.provider)]);
//# sourceMappingURL=users.js.map