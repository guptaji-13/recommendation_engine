import { db } from "../db/drizzle/index.js";
import { eq, desc } from "drizzle-orm";
import { userEvents } from "../db/drizzle/schema/userEvents.js";
export class EventDAO {
    static async createEvent(event) {
        const result = (await db.insert(userEvents).values(event).returning());
        return result[0] || null;
    }
    static async getRecentEvents(userId, limit = 20) {
        return db
            .select()
            .from(userEvents)
            .where(eq(userEvents.userId, userId))
            .orderBy(desc(userEvents.createdAt))
            .limit(limit);
    }
    static async getMovieEvents(movieId, limit = 20) {
        return db
            .select()
            .from(userEvents)
            .where(eq(userEvents.movieId, movieId))
            .orderBy(desc(userEvents.createdAt))
            .limit(limit);
    }
}
//# sourceMappingURL=events.dao.js.map