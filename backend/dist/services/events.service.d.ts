export declare class EventService {
    static createEvent(event: any): Promise<import("../models/events.model.js").Event | null>;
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
//# sourceMappingURL=events.service.d.ts.map