import { db } from "../db/drizzle/index.js";
import { eq, and } from "drizzle-orm";
import { users } from "../db/drizzle/schema/users.js";
import type { User } from "../models/users.model.js";

export class UserDAO {
	static async createUser(user: User): Promise<User | null> {
		try {
			const inserted = (await db.insert(users).values(user).returning()) as User[];

			return inserted[0] || null;
		} catch (error) {
			console.error("❌ Error creating user:", error);
			throw error;
		}
	}

	static async getUserById(id: number): Promise<User | null> {
		const result = (await db.select().from(users).where(eq(users.id, id)).limit(1)) as User[];
		return result[0] || null;
	}

	static async getUserByExternalId(externalId: string, provider: string): Promise<User | null> {
		const result = (await db
			.select()
			.from(users)
			.where(and(eq(users.externalId, externalId), eq(users.provider, provider)))
			.limit(1)) as User[];
		return result[0] || null;
	}

	static async updateUser(
		id: number,
		updates: Partial<Omit<User, "id" | "createdAt" | "updatedAt">>
	): Promise<boolean> {
		const updated = (await db
			.update(users)
			.set({ ...updates })
			.where(eq(users.id, id))
			.returning()) as User[];

		return updated.length > 0;
	}

	static async deleteUser(id: number): Promise<boolean> {
		const deleted = await db.delete(users).where(eq(users.id, id)).returning();
		return deleted.length > 0;
	}

	static async getAllUsers(): Promise<User[]> {
		const result = await db.select().from(users);
		return result as User[];
	}
}
