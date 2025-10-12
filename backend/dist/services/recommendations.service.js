import { RecommendationDAO } from "../dao/recommedations.dao.js";
export class RecommendationService {
    static async addRecommendation(recommedation) {
        return RecommendationDAO.addRecommendation(recommedation);
    }
    static async getTopRecommendations(userId, limit = 10) {
        return RecommendationDAO.getTopRecommendations(userId, limit);
    }
    static async deleteExpiredRecommendations() {
        return RecommendationDAO.deleteExpiredRecommendations();
    }
}
//# sourceMappingURL=recommendations.service.js.map