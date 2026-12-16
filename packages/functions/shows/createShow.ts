import { z } from "zod";
import { createShow, createShowZodSchema } from "@cine-reserve/core/show";

export const handler = async (event: any) => {
    const { body } = event;

    const parsedBody = JSON.parse(body);
    const parsedDataResult = createShowZodSchema.safeParse(parsedBody);
    if (!parsedDataResult.success) {
        return {
            statusCode: 400,
            body: JSON.stringify({ errors: z.flattenError(parsedDataResult.error).fieldErrors }),
        };
    }
    const show = await createShow(parsedDataResult.data);

    return {
        statusCode: 201,
        body: JSON.stringify(show),
    };
};