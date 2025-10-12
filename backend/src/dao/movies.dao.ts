import { db } from "../db/drizzle/index.js";
import { movies } from "../db/drizzle/schema/movies.js";
import { eq, arrayContains } from "drizzle-orm";
import type { Movie } from "../models/movies.model.js";

export class MovieDAO {
	static async addMovie(movie: Movie): Promise<Movie | null> {
		try {
			const result = (await db.insert(movies).values(movie).returning()) as Movie[];
			return result[0] || null;
		} catch (error) {
			console.error("❌ Error adding movie:");
			throw error;
		}
	}

	static async getMovieById(id: number) {
		return db.select().from(movies).where(eq(movies.id, id));
	}

	static async getAllMovies(limit = 20) {
		return db.select().from(movies).limit(limit);
	}
}
