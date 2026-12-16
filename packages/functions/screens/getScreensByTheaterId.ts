import { getScreens } from "@cine-reserve/core/screen";

export const handler = async (event: { pathParameters?: { theaterId?: string } }) => {
    const theaterId = Number(event.pathParameters?.theaterId);
    if (!Number.isInteger(theaterId) || theaterId <= 0) {
        return {
            statusCode: 400,
            body: JSON.stringify({ error: "Invalid theater id" }),
        };
    }

    const screens = await getScreens(theaterId);

    return {
        statusCode: 200,
        body: JSON.stringify(screens),
    };
};