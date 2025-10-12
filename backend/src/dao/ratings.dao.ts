import { db } from "../db/drizzle/index.js";
import { eq, desc } from "drizzle-orm";
import { ratings } from "../db/drizzle/schema/ratings.js";
import type { Rating } from "../models/ratings.model.js";

export class RatingDAO {
	static async upsertRating(rating: Rating): Promise<Rating | null> {
		try {
			// Check if a rating already exists for the user and movie
			const existing = (await db
				.insert(ratings)
				.values(rating)
				.onConflictDoUpdate({
					target: [ratings.userId, ratings.movieId],
					set: { rating: rating.rating },
				})
				.returning()) as Rating[];
			return existing[0] || null;
		} catch (error) {
			console.error("Error adding/updating rating:", error);
			return null;
		}
	}
}
