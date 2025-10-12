import { db } from "../db/drizzle/index.js";
import { eq, desc } from "drizzle-orm";
import { userEvents } from "../db/drizzle/schema/userEvents.js";
import type { Event } from "../models/events.model.js";

export class EventDAO {
	static async createEvent(event: Event): Promise<Event | null> {
		const result = (await db.insert(userEvents).values(event).returning()) as Event[];
		return result[0] || null;
	}

	static async getRecentEvents(userId: number, limit = 20) {
		return db
			.select()
			.from(userEvents)
			.where(eq(userEvents.userId, userId))
			.orderBy(desc(userEvents.createdAt))
			.limit(limit);
	}

	static async getMovieEvents(movieId: number, limit = 20) {
		return db
			.select()
			.from(userEvents)
			.where(eq(userEvents.movieId, movieId))
			.orderBy(desc(userEvents.createdAt))
			.limit(limit);
	}
}
