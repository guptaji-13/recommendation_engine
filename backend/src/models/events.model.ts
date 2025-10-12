export interface Event {
	id: number;
	userId: number;
	movieId: number;
	eventType: string; // VIEWED, LIKED, WATCHLIST, etc.
	createdAt: Date;
}
