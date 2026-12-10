import { z } from "zod";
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