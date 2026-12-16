import { z } from "zod";
import { createScreenZodSchema, createScreen } from "@cine-reserve/core/screen";

export const handler = async (event: { pathParameters?: { theaterId?: string }; body: string }) => {
    const theaterId = Number(event.pathParameters?.theaterId);
    if (!Number.isInteger(theaterId) || theaterId <= 0) {
        return {
            statusCode: 400,
            body: JSON.stringify({ error: "Invalid theater id" }),
        };
    }

    const parsedBody = JSON.parse(event.body);
    const parsedDataResult = createScreenZodSchema.safeParse({
        ...parsedBody,
        theaterId,
    });
    if (!parsedDataResult.success) {
        return {
            statusCode: 400,
            body: JSON.stringify({ errors: z.flattenError(parsedDataResult.error).fieldErrors }),
        };
    }
    const screenData = parsedDataResult.data;

    const screen = await createScreen({
        ...screenData,
        theaterId: theaterId
    });

    return {
        statusCode: 201,
        body: JSON.stringify(screen),
    };
};