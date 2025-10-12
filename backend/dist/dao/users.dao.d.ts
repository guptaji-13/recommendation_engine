import type { User } from "../models/users.model.js";
export declare class UserDAO {
    static createUser(user: User): Promise<User | null>;
    static getUserById(id: number): Promise<User | null>;
    static getUserByExternalId(externalId: string, provider: string): Promise<User | null>;
    static updateUser(id: number, updates: Partial<Omit<User, "id" | "createdAt" | "updatedAt">>): Promise<boolean>;
    static deleteUser(id: number): Promise<boolean>;
    static getAllUsers(): Promise<User[]>;
}
//# sourceMappingURL=users.dao.d.ts.map