import type { Request, Response } from "express";
export declare class RecommendationController {
    static addRecommendation(req: Request, res: Response): Promise<void>;
    static getTopRecommendations(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
}
//# sourceMappingURL=recommendations.controller.d.ts.map