export declare class UserService {
    static createUser(user: any): Promise<import("../models/users.model.js").User | null>;
    static getUserById(id: number): Promise<import("../models/users.model.js").User | null>;
    static getUserByExternalId(externalId: string, provider?: string): Promise<import("../models/users.model.js").User | null>;
    static updateLastActive(userId: number): Promise<boolean>;
}
//# sourceMappingURL=users.service.d.ts.map