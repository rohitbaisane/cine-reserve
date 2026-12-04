import { eq } from "drizzle-orm";
import { db } from "../db";
import { z } from 'zod';

import { createMovieZodSchema } from "./input";
import { moviesTable } from "../schema/movie";

type CreateMovieInput = z.infer<typeof createMovieZodSchema>;

export const createMovie = async (movieData: CreateMovieInput) => {
    // Implement the logic to create a movie in the database
    // This function can be called from the handler in createMovie.ts
    const uuid = crypto.randomUUID();

    const [newMovie] = await db
        .insert(moviesTable)
        .values({ ...movieData, id: uuid })
        .returning();

    return newMovie;
};

export const getMovies = async () => {
    const movies = await db.select().from(moviesTable);
    return movies;
};

export const deleteMovie = async (id: string) => {
    await db.delete(moviesTable).where(eq(moviesTable.id, id));
};