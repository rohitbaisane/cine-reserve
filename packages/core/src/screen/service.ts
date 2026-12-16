import { z } from "zod";
import { eq } from "drizzle-orm";

import { createScreenZodSchema } from "./input";
import { db } from "../db";
import {
    screensTable
} from "../schema/index";

type CreateScreenInput = z.infer<typeof createScreenZodSchema>;

export const createScreen = async (screenData: CreateScreenInput) => {
    const screen = await db
        .insert(screensTable)
        .values(screenData)
        .returning();

    return screen;
};

export const getScreens = async (theaterId: number) => {
    const screens = await db
        .select()
        .from(screensTable)
        .where(eq(screensTable.theaterId, theaterId));

    return screens;
};

export const deleteScreen = async (screenId: number) => {
    await db
        .delete(screensTable)
        .where(eq(screensTable.id, screenId));

    return true;
};