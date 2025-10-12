import axios from "axios";
import { pool } from "./dbConnection.js";

const users = [];

let successCount = 0;
let failureCount = 0;
const insertDummyUsers = async (user) => {
	try {
		const response = await axios.post("http://localhost:3000/user", user, {
			headers: {
				"Content-Type": "application/json",
			},
		});
		console.log(`Inserted user: ${user.externalId}, Status: ${response.status}`);
		successCount++;
	} catch (error) {
		console.error(
			`Error inserting user ${user.externalId}:`,
			error.response ? error.response.data : error.message
		);
		failureCount++;
	}
};

const main = async () => {
	for (const user of users) {
		await insertDummyUsers(user);
	}
	console.log("Finished inserting dummy users.");
	console.log(`Success count: ${successCount}`);
	console.log(`Failure count: ${failureCount}`);
	process.exit(0);
};

main();
