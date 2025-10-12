import { MovieService } from "../services/movies.service.js";
export class MovieController {
    static async addMovie(req, res) {
        try {
            const movie = req.body;
            const result = await MovieService.addMovie(movie);
            res.status(201).json(result);
        }
        catch (err) {
            console.error(err);
            res.status(500).json({ error: "Failed to add movie" });
        }
    }
    static async getMovieById(req, res) {
        try {
            if (!req.params.id) {
                return res.status(400).json({ error: "Movie ID is required" });
            }
            const id = parseInt(req.params.id);
            const movie = await MovieService.getMovieById(id);
            res.json(movie);
        }
        catch (err) {
            console.error(err);
            res.status(500).json({ error: "Failed to fetch movie" });
        }
    }
    static async getMovies(req, res) {
        try {
            const limit = parseInt(req.query.limit) || 20;
            let movies = [];
            movies = await MovieService.getAllMovies(limit);
            res.json(movies);
        }
        catch (err) {
            console.error(err);
            res.status(500).json({ error: "Failed to fetch movies by genre" });
        }
    }
}
//# sourceMappingURL=movies.controller.js.map