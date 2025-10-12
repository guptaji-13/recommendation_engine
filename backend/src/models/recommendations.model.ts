export interface Recommendation {
	id: number;
	userId: number;
	movieId: number;
	score: number;
	reason?: string;
	createdAt: Date;
	expiresAt?: Date;
}
