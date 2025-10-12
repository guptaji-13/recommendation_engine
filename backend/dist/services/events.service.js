import { EventDAO } from "../dao/events.dao.js";
export class EventService {
    static async createEvent(event) {
        return EventDAO.createEvent(event);
    }
    static async getRecentEvents(userId, limit = 20) {
        return EventDAO.getRecentEvents(userId, limit);
    }
    static async getMovieEvents(movieId, limit = 20) {
        return EventDAO.getMovieEvents(movieId, limit);
    }
}
//# sourceMappingURL=events.service.js.map