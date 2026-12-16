import { z } from "zod";
import { eq } from "drizzle-orm";

import { db } from "../db";
import { createShowZodSchema } from './input';
import {
    showsTable
} from "../schema/index";

type CreateShowInput = z.infer<typeof createShowZodSchema>;
type UpdateShowInput = z.infer<typeof createShowZodSchema>;

export const createShow = async (showData: CreateShowInput) => {
    const [show] = await db
        .insert(showsTable)
        .values({
            movieId: showData.movieId,
            screenId: showData.screenId,
            startTime: showData.startTime,
            endTime: showData.endTime,
            language: showData.language,
            format: showData.format,
        })
        .returning();

    return show;
};

export const getShows = async () => {
    const shows = await db
        .select()
        .from(showsTable);

    return shows;
};

export const updateShow = async (showData: UpdateShowInput) => {
};

export const deleteShow = async (id: number) => {
    await db
        .delete(showsTable)
        .where(eq(showsTable.id, id));

    return true;
};