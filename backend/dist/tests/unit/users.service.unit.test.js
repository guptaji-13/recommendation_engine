// src/tests/unit/userService.unit.test.ts
import { UserService } from "../../services/users.service.js";
import { UserDAO } from "../../dao/users.dao.js";
// Mock the UserDAO methods
jest.mock("../../dao/users.dao.js");
describe("UserService Unit Tests", () => {
    beforeEach(() => {
        jest.clearAllMocks(); // Clear mocks before each test
    });
    it("should create a user", async () => {
        UserDAO.createUser.mockResolvedValue({
            id: 1,
            externalId: "123",
            provider: "local",
            email: "user@example.com",
            metadata: { age: 25 },
        });
        const user = await UserService.createUser({
            externalId: "123",
            provider: "local",
            email: "user@example.com",
            metadata: { age: 25 },
        });
        expect(user).toHaveProperty("id");
        expect(user?.externalId).toBe("123");
        expect(UserDAO.createUser).toHaveBeenCalledWith({
            externalId: "123",
            provider: "local",
            email: "user@example.com",
            metadata: { age: 25 },
        });
    });
    it("should fetch user by ID", async () => {
        UserDAO.getUserById.mockResolvedValue([
            { id: 1, externalId: "123", email: "user@example.com" },
        ]);
        const user = await UserService.getUserById(1);
        expect(user?.externalId).toBe("123");
        expect(UserDAO.getUserById).toHaveBeenCalledWith(1);
    });
    it("should fetch user by externalId", async () => {
        UserDAO.getUserByExternalId.mockResolvedValue([
            { id: 1, externalId: "123", email: "user@example.com" },
        ]);
        const user = await UserService.getUserByExternalId("123", "local");
        expect(user?.email).toBe("user@example.com");
        expect(UserDAO.getUserByExternalId).toHaveBeenCalledWith("123", "local");
    });
    it("should update last active timestamp", async () => {
        UserDAO.updateUser.mockResolvedValue({ success: true });
        const result = await UserService.updateLastActive(1);
        expect(result).toBe(true);
        expect(UserDAO.updateUser).toHaveBeenCalledWith(1, { lastActiveAt: expect.any(Date) });
    });
});
//# sourceMappingURL=users.service.unit.test.js.map