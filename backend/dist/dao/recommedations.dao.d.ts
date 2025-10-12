import type { Recommendation } from "../models/recommendations.model.js";
export declare class RecommendationDAO {
    static addRecommendation(recommendation: Recommendation): Promise<import("pg").QueryResult<never>>;
    static getTopRecommendations(userId: number, limit?: number): Promise<{
        id: number;
        userId: number;
        movieId: number;
        score: number;
        reason: string | null;
        createdAt: Date | null;
        expiresAt: Date | null;
    }[]>;
    static deleteExpiredRecommendations(): Promise<import("pg").QueryResult<never>>;
}
//# sourceMappingURL=recommedations.dao.d.ts.map