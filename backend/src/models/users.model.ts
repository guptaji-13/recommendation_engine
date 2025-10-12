export interface User {
	id: number;
	externalId: string;
	provider: string;
	email?: string;
	metadata?: Record<string, any>;
	lastActiveAt?: Date;
}
