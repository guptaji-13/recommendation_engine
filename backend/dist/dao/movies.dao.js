import { db } from "../db/drizzle/index.js";
import { movies } from "../db/drizzle/schema/movies.js";
import { eq, arrayContains } from "drizzle-orm";
export class MovieDAO {
    static async addMovie(movie) {
        try {
            const result = (await db.insert(movies).values(movie).returning());
            return result[0] || null;
        }
        catch (error) {
            console.error("❌ Error adding movie:");
            throw error;
        }
    }
    static async getMovieById(id) {
        return db.select().from(movies).where(eq(movies.id, id));
    }
    static async getAllMovies(limit = 20) {
        return db.select().from(movies).limit(limit);
    }
}
//# sourceMappingURL=movies.dao.js.map