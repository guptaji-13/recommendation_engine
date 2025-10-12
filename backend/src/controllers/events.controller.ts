import type { Request, Response } from "express";
import { EventService } from "../services/events.service.js";

export class EventController {
	static async createEvent(req: Request, res: Response) {
		try {
			const { userId, movieId, eventType } = req.body;
			const event = await EventService.createEvent({
				userId,
				movieId,
				eventType,
			});
			res.status(201).json(event);
		} catch (err) {
			console.error(err);
			res.status(500).json({ error: "Failed to create event" });
		}
	}

	static async getRecentEvents(req: Request, res: Response) {
		try {
			if (!req.params.userId) {
				return res.status(400).json({ error: "User ID is required" });
			}
			const userId = parseInt(req.params.userId);
			const limit = parseInt(req.query.limit as string) || 20;
			const events = await EventService.getRecentEvents(userId, limit);
			res.json(events);
		} catch (err) {
			console.error(err);
			res.status(500).json({ error: "Failed to fetch recent events" });
		}
	}
}
