import express from "express";
import { EventController } from "../controllers/events.controller.js";
const router = express.Router();
router.post("/event", EventController.createEvent);
router.get("/events/user/:userId", EventController.getRecentEvents);
export default router;
//# sourceMappingURL=events.route.js.map