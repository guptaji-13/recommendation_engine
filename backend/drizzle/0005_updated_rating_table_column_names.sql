ALTER TABLE "ratings" RENAME COLUMN "movie_id" TO "movieId";--> statement-breakpoint
ALTER TABLE "ratings" RENAME COLUMN "ratings" TO "rating";--> statement-breakpoint
CREATE UNIQUE INDEX "ratings_user_movie_idx" ON "ratings" USING btree ("user_id","movieId");