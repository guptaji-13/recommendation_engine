import type { Request, Response } from "express";
import { RecommendationService } from "../services/recommendations.service.js";

export class RecommendationController {
	static async addRecommendation(req: Request, res: Response) {
		try {
			const { userId, movieId, score, reason, expiresAt } = req.body;
			const rec = await RecommendationService.addRecommendation({
				userId,
				movieId,
				score,
				reason,
				expiresAt,
			});
			res.status(201).json(rec);
		} catch (err) {
			console.error(err);
			res.status(500).json({ error: "Failed to add recommendation" });
		}
	}

	static async getTopRecommendations(req: Request, res: Response) {
		try {
			if (!req.params.userId) {
				return res.status(400).json({ error: "User ID is required" });
			}
			const userId = parseInt(req.params.userId);
			const limit = parseInt(req.query.limit as string) || 10;
			const recs = await RecommendationService.getTopRecommendations(userId, limit);
			res.json(recs);
		} catch (err) {
			console.error(err);
			res.status(500).json({ error: "Failed to fetch recommendations" });
		}
	}
}
