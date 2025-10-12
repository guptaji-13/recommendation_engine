ALTER TABLE "movies" ALTER COLUMN "genres" SET DATA TYPE integer[];--> statement-breakpoint
ALTER TABLE "movies" ALTER COLUMN "genres" SET DEFAULT '{}'::int[];--> statement-breakpoint
ALTER TABLE "movies" ADD COLUMN "type" text NOT NULL;--> statement-breakpoint
ALTER TABLE "movies" ADD COLUMN "language" text;--> statement-breakpoint
ALTER TABLE "movies" ADD COLUMN "adult" boolean DEFAULT false;--> statement-breakpoint
ALTER TABLE "movies" ADD COLUMN "cast" integer[] DEFAULT '{}'::int[];--> statement-breakpoint
ALTER TABLE "movies" ADD COLUMN "keywords" integer[] DEFAULT '{}'::int[];--> statement-breakpoint
ALTER TABLE "movies" ADD COLUMN "vote_average" double precision;--> statement-breakpoint
ALTER TABLE "movies" ADD COLUMN "vote_count" integer;--> statement-breakpoint
CREATE INDEX "movies_cast_idx" ON "movies" USING gin ("cast");--> statement-breakpoint
CREATE INDEX "movies_keywords_idx" ON "movies" USING gin ("keywords");--> statement-breakpoint
ALTER TABLE "movies" DROP COLUMN "poster_path";--> statement-breakpoint
ALTER TABLE "movies" DROP COLUMN "created_at";