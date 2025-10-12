import { MovieDAO } from "../dao/movies.dao.js";
export class MovieService {
    static async addMovie(movie) {
        return MovieDAO.addMovie(movie);
    }
    static async getMovieById(id) {
        return MovieDAO.getMovieById(id);
    }
    static async getAllMovies(limit = 20) {
        return MovieDAO.getAllMovies(limit);
    }
}
//# sourceMappingURL=movies.service.js.map