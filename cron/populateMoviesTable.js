import axios from "axios";
import { pool } from "./dbConnection.js";

const options = {
	method: "GET",
	headers: {
		accept: "application/json",
		Authorization: process.env.MOVIES_DB_AUTH_TOKEN,
	},
};

const langMap = {};
const genreMap = {};
const keywordMap = {};
const actorMap = {};

const fetchLanguages = async () => {
	try {
		const url = "https://api.themoviedb.org/3/configuration/languages";
		const response = await axios.get(url, options);
		response.data.forEach((lang) => {
			langMap[lang.iso_639_1] = lang.english_name;
		});
	} catch (error) {
		console.error("Error fetching languages:", error);
	}
};

const fetchGenres = async () => {
	try {
		const genres = await pool.query("SELECT id, name FROM genres");
		genres.rows.forEach((genre) => {
			genreMap[genre.id] = genre.name;
		});
		const movieGenreUrl = "https://api.themoviedb.org/3/genre/movie/list?language=en";
		const tvGenreUrl = "https://api.themoviedb.org/3/genre/tv/list?language=en";

		const newGenres = {};
		const movieResponse = await axios.get(movieGenreUrl, options);
		movieResponse.data.genres.forEach((genre) => {
			if (!genreMap[genre.id]) {
				newGenres[genre.id] = genre.name;
			}
		});
		const tvResponse = await axios.get(tvGenreUrl, options);
		tvResponse.data.genres.forEach((genre) => {
			if (!genreMap[genre.id]) {
				newGenres[genre.id] = genre.name;
			}
		});
		const insertValues = Object.entries(newGenres)
			.map(([id, name]) => `(${id}, '${name.replace(/'/g, "''")}')`)
			.join(", ");
		if (insertValues.length > 0) {
			const insertQuery = `INSERT INTO genres (id, name) VALUES ${insertValues} ON CONFLICT (id) DO NOTHING`;
			await pool.query(insertQuery);
			console.log(`Inserted ${Object.keys(newGenres).length} new genres.`);
			const updatedGenres = await pool.query("SELECT id, name FROM genres");
			updatedGenres.rows.forEach((genre) => {
				genreMap[genre.id] = genre.name;
			});
		}
	} catch (error) {
		console.error("Error fetching genres:", error);
	}
};

const fetchKeywords = async () => {
	try {
		const keywords = await pool.query("SELECT id, name FROM keywords");
		keywords.rows.forEach((keyword) => {
			keywordMap[keyword.id] = keyword.name;
		});
	} catch (error) {
		console.error("Error fetching keywords:", error);
	}
};

const fetchActors = async () => {
	try {
		const actors = await pool.query("SELECT id, name FROM actors");
		actors.rows.forEach((actor) => {
			actorMap[actor.id] = actor.name;
		});
	} catch (error) {
		console.error("Error fetching actors:", error);
	}
};

let fetchCount = 0;
let successCount = 0;
let errorCount = 0;
const fetchMovies = async (page) => {
	try {
		const url = `https://api.themoviedb.org/3/discover/movie?page=${page}&include_adult=false&include_video=false&language=en-US&sort_by=popularity.desc`;
		const response = await axios.get(url, options);
		const movies = response.data.results;
		fetchCount += movies.length;
		for (const movie of movies) {
			const {
				id,
				title,
				overview,
				original_language,
				genre_ids,
				popularity,
				vote_average,
				vote_count,
				release_date,
			} = movie;
			const langName = langMap[original_language] || original_language;
			const keywordUrl = `https://api.themoviedb.org/3/movie/${id}/keywords`;
			const keywordResponse = await axios.get(keywordUrl, options);
			for (const keyword of keywordResponse.data.keywords) {
				if (!keywordMap[keyword.id]) {
					const insertKeywordQuery = `INSERT INTO keywords (id, name) VALUES (${
						keyword.id
					}, '${keyword.name.replace(/'/g, "''")}') ON CONFLICT (id) DO NOTHING`;
					await pool.query(insertKeywordQuery);
					keywordMap[keyword.id] = keyword.name;
				}
			}
			const creditsUrl = `https://api.themoviedb.org/3/movie/${id}/credits?language=en-US`;
			const creditsResponse = await axios.get(creditsUrl, options);
			const casts = creditsResponse.data.cast.slice(0, 10); // top 10 cast members
			for (const cast of casts) {
				if (!actorMap[cast.id]) {
					const insertActorQuery = `INSERT INTO actors (id, name) VALUES (${
						cast.id
					}, '${cast.name.replace(/'/g, "''")}') ON CONFLICT (id) DO NOTHING`;
					await pool.query(insertActorQuery);
					actorMap[cast.id] = cast.name;
				}
			}
			const data = {
				id,
				title: title.replace(/'/g, "''"),
				type: "movie",
				overview: overview ? overview.replace(/'/g, "''") : null,
				language: langName,
				genres: genre_ids,
				actors: casts.map((c) => c.id),
				keywords: keywordResponse.data.keywords.map((k) => k.id),
				popularity,
				vote_average,
				vote_count,
				release_date: release_date ? `'${release_date}'` : null,
			};
			const insertMovieQuery = `INSERT INTO movies (id, title, type, overview, language, genres, actors, keywords, popularity, vote_average, vote_count, release_date) VALUES (
				${data.id},
				'${data.title}',
				'${data.type}',
				'${data.overview}',
				'${data.language}',
				${data.genres.length ? `ARRAY[${data.genres.join(", ")}]` : "NULL"},
				${data.actors.length ? `ARRAY[${data.actors.join(", ")}]` : "NULL"},
				${data.keywords.length ? `ARRAY[${data.keywords.join(", ")}]` : "NULL"},
				${data.popularity},
				${data.vote_average},
				${data.vote_count},
				${data.release_date}
			) ON CONFLICT (id) DO NOTHING`;
			try {
				await pool.query(insertMovieQuery);
				successCount++;
			} catch (error) {
				console.log(insertMovieQuery);
				console.error("Error inserting movie:", error);
				errorCount++;
			}
		}
	} catch (error) {
		console.error("Error fetching movies:", error);
		return [];
	}
};

const init = async () => {
	const movies = await pool.query("SELECT id FROM movies");
	const movieIds = movies.rows.map((m) => m.id);
	console.log(movieIds.toString());
	// await fetchLanguages();
	// await fetchGenres();
	// await fetchKeywords();
	// await fetchActors();
	// for (let page = 11; page <= 10; page++) {
	// 	console.log(`Fetching movies from page ${page}`);
	// 	await fetchMovies(page);
	// 	console.log(
	// 		`Fetched ${fetchCount} movies so far. Successfully inserted: ${successCount}, Errors: ${errorCount}`
	// 	);
	// }
	// pool.end();
	// console.log("Finished populating movies table.");
};

init();
