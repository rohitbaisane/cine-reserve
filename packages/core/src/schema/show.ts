import {
    pgTable,
    varchar,
    integer,
    text,
    timestamp,
    serial
} from "drizzle-orm/pg-core";

const showsTable = pgTable("shows", {
    id: serial("id").primaryKey(),
    movie_id: integer("movie_id").notNull(),
    screen_id: integer("screen_id").notNull(),
    start_time: text("start_time").notNull(),
    end_time: text("end_time").notNull(),
    language: varchar("language").notNull(),
    format: varchar("format").notNull(),
    createdAt: timestamp("created_at").defaultNow(),
    updatedAt: timestamp("updated_at").defaultNow(),
});

