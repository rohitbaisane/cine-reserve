CREATE TABLE "movies" (
	"id" uuid PRIMARY KEY NOT NULL,
	"title" varchar NOT NULL,
	"description" varchar,
	"poster_url" varchar,
	"runtime_mins" integer NOT NULL,
	"languages" text[] NOT NULL,
	"release_date" date NOT NULL,
	"created_at" date DEFAULT now(),
	"updated_at" date DEFAULT now()
);
