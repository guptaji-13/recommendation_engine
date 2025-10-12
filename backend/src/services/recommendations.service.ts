import { RecommendationDAO } from "../dao/recommedations.dao.js";

export class RecommendationService {
	static async addRecommendation(recommedation: any) {
		return RecommendationDAO.addRecommendation(recommedation);
	}

	static async getTopRecommendations(userId: number, limit = 10) {
		return RecommendationDAO.getTopRecommendations(userId, limit);
	}

	static async deleteExpiredRecommendations() {
		return RecommendationDAO.deleteExpiredRecommendations();
	}
}
