import { eq } from "drizzle-orm";
import { z } from "zod";

import { createTheaterZodSchema } from "./input";
import { db } from "../db";
import { theatersTable } from "../schema/index";

type CreateTheaterInput = z.infer<typeof createTheaterZodSchema>;

export const createTheater = async (theaterData: CreateTheaterInput) => {
    const [theater] = await db
        .insert(theatersTable)
        .values(theaterData)
        .returning();

    return theater;
};

export const getTheaters = async () => {
    const theaters = await db.select().from(theatersTable);
    return theaters;
};

export const updateTheater = async (id: number, theaterData: CreateTheaterInput) => {
    const [theater] = await db
        .update(theatersTable)
        .set({ ...theaterData, updatedAt: new Date() })
        .where(eq(theatersTable.id, id))
        .returning();

    return theater;
};

export const deleteTheater = async (id: number) => {
    await db.delete(theatersTable).where(eq(theatersTable.id, id));
};