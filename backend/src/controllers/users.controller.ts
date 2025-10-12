import type { Request, Response } from "express";
import { UserService } from "../services/users.service.js";

export class UserController {
	static async createUser(req: Request, res: Response) {
		try {
			const { externalId, provider, email, metadata } = req.body;
			const user = await UserService.createUser({
				externalId,
				provider: provider || "local",
				email,
				metadata,
			});
			res.status(201).json(user);
		} catch (err) {
			console.error(err);
			res.status(500).json({ error: "Failed to create user" });
		}
	}

	static async getUserById(req: Request, res: Response) {
		try {
			if (!req.params.id) {
				return res.status(400).json({ error: "User ID is required" });
			}
			const id = parseInt(req.params.id);
			const user = await UserService.getUserById(id);
			res.json(user);
		} catch (err) {
			console.error(err);
			res.status(500).json({ error: "Failed to fetch user" });
		}
	}
}
