import axios from "axios";
import { pool } from "./dbConnection.js";

const eventTypes = ["viewed", "shared", "added_to_watchlist"];

let movieIds = [];
let successCount = 0;
let failureCount = 0;
const insertDummyEvents = async (numRows) => {
	for (let i = 0; i < numRows; i++) {
		const userId = Math.floor(Math.random() * 51) + 1; // 1-51
		const movieId = movieIds[Math.floor(Math.random() * movieIds.length)];
		const eventType = eventTypes[Math.floor(Math.random() * eventTypes.length)];

		const data = {
			userId,
			movieId,
			eventType,
		};
		try {
			await axios.post("http://localhost:3000/event", data, {
				headers: {
					"Content-Type": "application/json",
				},
			});
			console.log(`Inserted event: ${JSON.stringify(data)}`);
			successCount++;
		} catch (error) {
			console.error(
				`Error inserting event ${JSON.stringify(data)}:`,
				error.response ? error.response.data : error.message
			);
			failureCount++;
		}
	}
};

const main = async () => {
	const moviesResult = await pool.query("SELECT id FROM movies");
	movieIds = moviesResult.rows.map((row) => row.id);
	await insertDummyEvents(5000);
	console.log(`Successfully inserted ${successCount} events.`);
	console.log(`Failed to insert ${failureCount} events.`);
};

main();
