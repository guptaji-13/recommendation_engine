import { MovieDAO } from "../dao/movies.dao.js";

export class MovieService {
	static async addMovie(movie: any) {
		return MovieDAO.addMovie(movie);
	}

	static async getMovieById(id: number) {
		return MovieDAO.getMovieById(id);
	}

	static async getAllMovies(limit = 20) {
		return MovieDAO.getAllMovies(limit);
	}
}
