export declare class RecommendationService {
    static addRecommendation(recommedation: any): Promise<import("pg").QueryResult<never>>;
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
//# sourceMappingURL=recommendations.service.d.ts.map