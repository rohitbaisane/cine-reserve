import { z } from 'zod';

export const createShowZodSchema = z.object({
    movieId: z.uuid({ message: 'Invalid movie ID' }),
    theaterId: z.int({ message: 'Invalid theater ID' }),
    screenId: z.int({ message: 'Invalid screen ID' }),
    startTime: z.coerce.date({ message: 'Invalid show time' }),
    endTime: z.coerce.date({ message: 'Invalid show time' }),
    format: z.string({ message: 'Invalid format' }),
    language: z.string({ message: 'Invalid language' }),
});

export const updateShowZodSchema = createShowZodSchema;

export const getShowsFilterZodSchema = z.object({
    movie_id: z.string().optional(),
    theater_id: z.string().optional(),
    start_time: z.date().optional(),
    end_time: z.date().optional(),
    format: z.enum(['2D', '3D', 'IMAX']).optional(),
});