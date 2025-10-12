import { UserDAO } from "../dao/users.dao.js";
export class UserService {
    static async createUser(user) {
        return UserDAO.createUser(user);
    }
    static async getUserById(id) {
        return UserDAO.getUserById(id);
    }
    static async getUserByExternalId(externalId, provider = "local") {
        return UserDAO.getUserByExternalId(externalId, provider);
    }
    static async updateLastActive(userId) {
        return UserDAO.updateUser(userId, { lastActiveAt: new Date() });
    }
}
//# sourceMappingURL=users.service.js.map