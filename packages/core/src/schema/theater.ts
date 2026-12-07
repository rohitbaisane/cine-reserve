import {
    pgTable,
    serial,
    varchar,
    timestamp
} from "drizzle-orm/pg-core";

export const theatersTable = pgTable("theaters", {
    id: serial("id").primaryKey(),
    name: varchar("name").notNull(),
    city: varchar("city").notNull(),
    address: varchar("address").notNull(),
    createdAt: timestamp("created_at").defaultNow(),
    updatedAt: timestamp("updated_at").defaultNow(),
});
