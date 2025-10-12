import type { Request, Response } from "express";
export declare class MovieController {
    static addMovie(req: Request, res: Response): Promise<void>;
    static getMovieById(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    static getMovies(req: Request, res: Response): Promise<void>;
}
//# sourceMappingURL=movies.controller.d.ts.map