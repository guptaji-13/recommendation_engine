ALTER TABLE "movies" RENAME COLUMN "cast" TO "actors";--> statement-breakpoint
DROP INDEX "movies_cast_idx";--> statement-breakpoint
CREATE INDEX "movies_actors_idx" ON "movies" USING gin ("actors");