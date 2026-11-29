import { pgTable, varchar, integer, text, uuid, date } from "drizzle-orm/pg-core";

export const moviesTable = pgTable("movies", {
    id: uuid().primaryKey(),
    title: varchar().notNull(),
    description: varchar(),
    poster_url: varchar(),
    runtime_mins: integer().notNull(),
    languages: text().array().notNull(),
    release_date: date().notNull(),
    created_at: date().defaultNow(),
    updated_at: date().defaultNow(),
});
