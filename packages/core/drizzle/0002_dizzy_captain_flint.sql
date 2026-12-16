CREATE TABLE "shows" (
	"id" serial PRIMARY KEY NOT NULL,
	"movie_id" uuid NOT NULL,
	"screen_id" integer NOT NULL,
	"start_time" timestamp NOT NULL,
	"end_time" timestamp NOT NULL,
	"language" varchar NOT NULL,
	"format" varchar NOT NULL,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
