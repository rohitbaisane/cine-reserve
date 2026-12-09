import { z } from "zod";

import { createTheaterZodSchema, updateTheater } from "@cine-reserve/core/theater";

export const handler = async (event: { body: string; pathParameters?: { id?: string } }) => {
    const id = Number(event.pathParameters?.id);
    if (!Number.isInteger(id) || id <= 0) {
        return {
            statusCode: 400,
            body: JSON.stringify({ error: "Invalid theater id" }),
        };
    }

    const parsedBody = JSON.parse(event.body);
    const parsedDataResult = createTheaterZodSchema.safeParse(parsedBody);
    if (!parsedDataResult.success) {
        return {
            statusCode: 400,
            body: JSON.stringify({ errors: z.flattenError(parsedDataResult.error).fieldErrors }),
        };
    }

    const theater = await updateTheater(id, parsedDataResult.data);
    if (!theater) {
        return {
            statusCode: 404,
            body: JSON.stringify({ error: "Theater not found" }),
        };
    }

    return {
        statusCode: 200,
        body: JSON.stringify(theater),
    };
};
