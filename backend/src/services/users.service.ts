import { UserDAO } from "../dao/users.dao.js";

export class UserService {
	static async createUser(user: any) {
		return UserDAO.createUser(user);
	}

	static async getUserById(id: number) {
		return UserDAO.getUserById(id);
	}

	static async getUserByExternalId(externalId: string, provider = "local") {
		return UserDAO.getUserByExternalId(externalId, provider);
	}

	static async updateLastActive(userId: number) {
		return UserDAO.updateUser(userId, { lastActiveAt: new Date() });
	}
}
