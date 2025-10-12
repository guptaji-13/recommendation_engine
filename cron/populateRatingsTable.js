import { pool } from "./dbConnection.js";

let successCount = 0;
let failureCount = 0;
const generateDummyRatings = async (TOTAL_RATINGS = 2000) => {
	try {
		console.log("Fetching movies and users...");

		const { rows: movies } = await pool.query(`
			SELECT id AS movie_id, vote_average, vote_count
			FROM movies
			WHERE vote_average IS NOT NULL
			AND vote_count IS NOT NULL
			AND vote_count > 0`);

		const { rows: users } = await pool.query(`
			SELECT id AS user_id
			FROM users`);

		if (!movies.length || !users.length) {
			console.log("No movies or users found. Aborting.");
			return;
		}

		console.log(`Fetched ${movies.length} movies and ${users.length} users`);

		const totalVoteCount = movies.reduce((sum, m) => sum + Number(m.vote_count || 0), 0);

		for (const movie of movies) {
			const { movie_id, vote_average, vote_count } = movie;

			// Determine number of ratings for this movie based on popularity
			let movieRatingsCount = Math.round((vote_count / totalVoteCount) * TOTAL_RATINGS);
			if (movieRatingsCount < 1) movieRatingsCount = 1;

			for (let i = 0; i < movieRatingsCount + 10; i++) {
				// Pick a random user for each rating
				const randomUser = users[Math.floor(Math.random() * users.length)];
				const userId = randomUser.user_id;

				// Add small random noise to simulate variation
				const noise = (Math.random() - 0.5) * 2; // ±1
				let rating = Math.round(vote_average + noise);
				rating = Math.max(1, Math.min(10, rating));

				// Add outliers occasionally
				if (Math.random() < 0.05) {
					rating = Math.floor(Math.random() * 10) + 1; // Random rating between 1-10
				}

				try {
					await pool.query(`
						INSERT INTO ratings (user_id, movie_id, rating)
						VALUES (${userId}, ${movie_id}, ${rating})
						ON CONFLICT DO NOTHING`);
					successCount++;
				} catch (error) {
					console.error("❌ Error inserting rating:", error);
					failureCount++;
				}
			}
		}
		console.log(`✅ Successfully inserted ${successCount} ratings`);
		console.log(`❌ Failed to insert ${failureCount} ratings`);
	} catch (error) {
		console.error("❌ Error generating dummy ratings:", error);
	} finally {
		await pool.end();
	}
};

generateDummyRatings();
