import { db } from "../db/drizzle/index.js";
import { recommendations } from "../db/drizzle/schema/recommendations.js";
import { eq, desc, and, lt } from "drizzle-orm";
export class RecommendationDAO {
    static async addRecommendation(recommendation) {
        return db.insert(recommendations).values(recommendation);
    }
    static async getTopRecommendations(userId, limit = 10) {
        return db
            .select()
            .from(recommendations)
            .where(eq(recommendations.userId, userId))
            .orderBy(desc(recommendations.score))
            .limit(limit);
    }
    static async deleteExpiredRecommendations() {
        return db.delete(recommendations).where(lt(recommendations.expiresAt, new Date()));
    }
}
//# sourceMappingURL=recommedations.dao.js.map