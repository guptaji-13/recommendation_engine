import { RatingService } from "../services/ratings.service.js";
export class RatingController {
    static async upsertRating(req, res) {
        try {
            const rating = req.body.rating;
            if (rating < 1 || rating > 10) {
                return res.status(400).json({ error: "Rating must be between 1 and 10" });
            }
            const result = await RatingService.upsertRating(req.body);
            res.status(201).json(result);
        }
        catch (err) {
            console.error(err);
            res.status(500).json({ error: "Failed to upsert rating" });
        }
    }
}
//# sourceMappingURL=ratings.controller.js.map