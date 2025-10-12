import express from "express";
import { UserController } from "../controllers/users.controller.js";
const router = express.Router();
router.post("/user", UserController.createUser);
router.get("/user/:id", UserController.getUserById);
export default router;
//# sourceMappingURL=users.route.js.map