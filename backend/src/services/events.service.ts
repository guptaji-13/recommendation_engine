import { EventDAO } from "../dao/events.dao.js";

export class EventService {
	static async createEvent(event: any) {
		return EventDAO.createEvent(event);
	}

	static async getRecentEvents(userId: number, limit = 20) {
		return EventDAO.getRecentEvents(userId, limit);
	}

	static async getMovieEvents(movieId: number, limit = 20) {
		return EventDAO.getMovieEvents(movieId, limit);
	}
}
