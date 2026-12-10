import { z } from "zod";

export const createScreenZodSchema = z.object({
    name: z.string().trim().min(1, { message: "Name is required" }),
    theaterId: z.number().int().positive({ message: "Theater ID must be a positive integer" }),
    capacity: z.number().int().positive({ message: "Capacity must be a positive integer" }),
});