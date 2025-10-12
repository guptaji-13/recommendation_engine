import { db } from "../db/drizzle/index.js";
import { eq, and } from "drizzle-orm";
import { users } from "../db/drizzle/schema/users.js";
export class UserDAO {
    static async createUser(user) {
        try {
            const inserted = (await db.insert(users).values(user).returning());
            return inserted[0] || null;
        }
        catch (error) {
            console.error("❌ Error creating user:", error);
            throw error;
        }
    }
    static async getUserById(id) {
        const result = (await db.select().from(users).where(eq(users.id, id)).limit(1));
        return result[0] || null;
    }
    static async getUserByExternalId(externalId, provider) {
        const result = (await db
            .select()
            .from(users)
            .where(and(eq(users.externalId, externalId), eq(users.provider, provider)))
            .limit(1));
        return result[0] || null;
    }
    static async updateUser(id, updates) {
        const updated = (await db
            .update(users)
            .set({ ...updates })
            .where(eq(users.id, id))
            .returning());
        return updated.length > 0;
    }
    static async deleteUser(id) {
        const deleted = await db.delete(users).where(eq(users.id, id)).returning();
        return deleted.length > 0;
    }
    static async getAllUsers() {
        const result = await db.select().from(users);
        return result;
    }
}
//# sourceMappingURL=users.dao.js.map