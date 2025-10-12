import type { Request, Response } from "express";
export declare class EventController {
    static createEvent(req: Request, res: Response): Promise<void>;
    static getRecentEvents(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
}
//# sourceMappingURL=events.controller.d.ts.map