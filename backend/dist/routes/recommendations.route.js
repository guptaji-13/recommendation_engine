import express from "express";
import { RecommendationController } from "../controllers/recommendations.controller.js";
const router = express.Router();
router.post("/recommendation", RecommendationController.addRecommendation);
router.get("/recommendations/user/:userId", RecommendationController.getTopRecommendations);
export default router;
//# sourceMappingURL=recommendations.route.js.map