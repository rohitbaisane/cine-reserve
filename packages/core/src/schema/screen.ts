import { pgTable, varchar, integer, timestamp, serial } from "drizzle-orm/pg-core";
import { theatersTable } from './theater';

export const screensTable = pgTable("screens", {
    id: serial("id").primaryKey(),
    name: varchar("name").notNull(),
    capacity: integer("capacity").notNull(),
    theaterId: integer("theater_id").references(() => theatersTable.id).notNull(),
    createdAt: timestamp("created_at").defaultNow(),
    updatedAt: timestamp("updated_at").defaultNow(),
});

