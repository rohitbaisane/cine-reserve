import { z } from "zod";

import { createTheaterZodSchema, createTheater } from "@cine-reserve/core/theater";

export const handler = async (event: { body: string; }) => {
    const parsedBody = JSON.parse(event.body);

    const parsedDataResult = createTheaterZodSchema.safeParse(parsedBody);
    if (!parsedDataResult.success) {
        return {
            statusCode: 400,
            body: JSON.stringify({ errors: z.flattenError(parsedDataResult.error).fieldErrors }),
        };
    }

    const theater = await createTheater(parsedDataResult.data);

    return {
        statusCode: 201,
        body: JSON.stringify(theater),
    };
};