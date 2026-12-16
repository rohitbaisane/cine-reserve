import {
    pgTable,
    varchar,
    integer,
    timestamp,
    serial,
    uuid
} from "drizzle-orm/pg-core";

export const showsTable = pgTable("shows", {
    id: serial("id").primaryKey(),
    movieId: uuid("movie_id").notNull(),
    screenId: integer("screen_id").notNull(),
    startTime: timestamp("start_time").notNull(),
    endTime: timestamp("end_time").notNull(),
    language: varchar("language").notNull(),
    format: varchar("format").notNull(),
    createdAt: timestamp("created_at").defaultNow(),
    updatedAt: timestamp("updated_at").defaultNow(),
});

