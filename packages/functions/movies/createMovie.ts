import { z } from 'zod';

import { createMovie, createMovieZodSchema } from "@cine-reserve/core/movie";

export const handler = async (event: { body: string; }) => {
    const parsedBody = JSON.parse(event.body);

    const parsedDataResult = createMovieZodSchema.safeParse(parsedBody);
    if (!parsedDataResult.success) {
        return {
            statusCode: 400,
            body: JSON.stringify({ errors: z.flattenError(parsedDataResult.error).fieldErrors }),
        };
    }

    const movieData = parsedDataResult.data;

    const movie = await createMovie(movieData);

    return {
        statusCode: 201,
        body: JSON.stringify(movie),
    };
};