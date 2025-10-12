ALTER TABLE "ratings" RENAME COLUMN "movieId" TO "movie_id";--> statement-breakpoint
DROP INDEX "ratings_user_movie_idx";--> statement-breakpoint
CREATE UNIQUE INDEX "ratings_user_movie_idx" ON "ratings" USING btree ("user_id","movie_id");