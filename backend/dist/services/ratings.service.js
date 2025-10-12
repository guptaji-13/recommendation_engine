import { RatingDAO } from "../dao/ratings.dao.js";
export class RatingService {
    static async upsertRating(rating) {
        return RatingDAO.upsertRating(rating);
    }
}
//# sourceMappingURL=ratings.service.js.map