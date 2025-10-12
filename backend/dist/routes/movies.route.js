import express from "express";
import { MovieController } from "../controllers/movies.controller.js";
const router = express.Router();
router.post("/movie", MovieController.addMovie);
router.get("/movie/:id", MovieController.getMovieById);
router.get("/movies", MovieController.getMovies);
export default router;
//# sourceMappingURL=movies.route.js.map