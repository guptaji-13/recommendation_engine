import { RatingDAO } from "../dao/ratings.dao.js";

export class RatingService {
	static async upsertRating(rating: any) {
		return RatingDAO.upsertRating(rating);
	}
}
