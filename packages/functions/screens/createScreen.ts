import { z } from "zod";
import { createScreenZodSchema, createScreen } from "@cine-reserve/core/screen";

export const handler = async (event: { pathParamaters: string; body: string; }) => {
    const { pathParamaters, body } = event;
    const theaterId: number = parseInt(pathParamaters);

    const parsedBody = JSON.parse(body);
    const parsedDataResult = createScreenZodSchema.safeParse(parsedBody);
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