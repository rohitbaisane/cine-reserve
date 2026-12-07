CREATE TABLE "screens" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" varchar NOT NULL,
	"capacity" integer NOT NULL,
	"theater_id" integer NOT NULL,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "theaters" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" varchar NOT NULL,
	"city" varchar NOT NULL,
	"address" varchar NOT NULL,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
ALTER TABLE "screens" ADD CONSTRAINT "screens_theater_id_theaters_id_fk" FOREIGN KEY ("theater_id") REFERENCES "public"."theaters"("id") ON DELETE no action ON UPDATE no action;