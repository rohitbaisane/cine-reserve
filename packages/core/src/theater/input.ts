import { z } from "zod";

export const createTheaterZodSchema = z.object({
    name: z.string().trim().min(1, { message: "Name is required" }),
    address: z.string().trim().min(1, { message: "Address is required" }),
    city: z.string().trim().min(1, { message: "City is required" }),
});