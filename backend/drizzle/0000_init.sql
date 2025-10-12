CREATE TABLE "movies" (
	"id" bigint PRIMARY KEY NOT NULL,
	"title" text NOT NULL,
	"overview" text,
	"genres" text[] DEFAULT '{}'::text[],
	"popularity" double precision,
	"poster_path" text,
	"release_date" date,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "recommendations" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" integer NOT NULL,
	"movieId" bigint NOT NULL,
	"score" double precision NOT NULL,
	"reason" text,
	"created_at" timestamp DEFAULT now(),
	"expires_at" timestamp
);
--> statement-breakpoint
CREATE TABLE "user_events" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" integer NOT NULL,
	"movie_id" integer NOT NULL,
	"event_type" text NOT NULL,
	"event_value" double precision,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "users" (
	"id" serial PRIMARY KEY NOT NULL,
	"external_id" text NOT NULL,
	"provider" text DEFAULT 'local',
	"email" text,
	"metadata" jsonb,
	"created_at" timestamp DEFAULT now(),
	"last_active_at" timestamp
);
--> statement-breakpoint
CREATE INDEX "movies_popularity_idx" ON "movies" USING btree ("popularity");--> statement-breakpoint
CREATE INDEX "movies_genres_idx" ON "movies" USING gin ("genres");--> statement-breakpoint
CREATE INDEX "recommendations_user_id_score_idx" ON "recommendations" USING btree ("user_id","score" DESC NULLS LAST);--> statement-breakpoint
CREATE INDEX "user_events_movie_id_idx" ON "user_events" USING btree ("movie_id");--> statement-breakpoint
CREATE INDEX "user_events_user_id_created_at_idx" ON "user_events" USING btree ("user_id","created_at");--> statement-breakpoint
CREATE UNIQUE INDEX "users_external_provider_idx" ON "users" USING btree ("external_id","provider");