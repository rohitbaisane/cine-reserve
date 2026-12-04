import { z } from 'zod';

export const createMovieZodSchema = z.object({
    title: z.string().trim().min(1, { message: 'Title is required' }),
    description: z.string().max(200, { message: 'Description is too long' }).optional(),
    poster_url: z.url({ message: 'Invalid poster URL' }).optional(),
    release_date: z.iso.date({ message: 'Invalid release date' }),
    runtime_mins: z.number().int().positive({ message: 'Runtime must be a positive integer' }),
    languages: z.array(z.string()).min(1, { message: 'At least one language is required' }),
});

export const idParamZodSchema = z.object({
    id: z.uuid({ message: 'Invalid movie ID' }),
});