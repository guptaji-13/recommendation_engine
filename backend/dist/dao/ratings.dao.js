import { db } from "../db/drizzle/index.js";
import { eq, desc } from "drizzle-orm";
import { ratings } from "../db/drizzle/schema/ratings.js";
export class RatingDAO {
    static async upsertRating(rating) {
        try {
            // Check if a rating already exists for the user and movie
            const existing = (await db
                .insert(ratings)
                .values(rating)
                .onConflictDoUpdate({
                target: [ratings.userId, ratings.movieId],
                set: { rating: rating.rating },
            })
                .returning());
            return existing[0] || null;
        }
        catch (error) {
            console.error("Error adding/updating rating:", error);
            return null;
        }
    }
}
//# sourceMappingURL=ratings.dao.js.map