import type { Event } from "../models/events.model.js";
export declare class EventDAO {
    static createEvent(event: Event): Promise<Event | null>;
    static getRecentEvents(userId: number, limit?: number): Promise<{
        id: number;
        userId: number;
        movieId: number;
        eventType: string;
        createdAt: Date | null;
    }[]>;
    static getMovieEvents(movieId: number, limit?: number): Promise<{
        id: number;
        userId: number;
        movieId: number;
        eventType: string;
        createdAt: Date | null;
    }[]>;
}
//# sourceMappingURL=events.dao.d.ts.map