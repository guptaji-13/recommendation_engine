import express from "express";
import { RatingController } from "../controllers/ratings.controller.js";
const router = express.Router();
router.post("/rating", RatingController.upsertRating);
export default router;
//# sourceMappingURL=ratings.route.js.map