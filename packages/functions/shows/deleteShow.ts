import { deleteShow } from "@cine-reserve/core/show";

export const handler = async (event: { pathParameters?: { showId?: string } | null }) => {
    const showId = Number(event.pathParameters?.showId);
    if (!Number.isInteger(showId) || showId <= 0) {
        return {
            statusCode: 400,
            body: JSON.stringify({ message: "Show id is required" }),
        };
    }

    await deleteShow(showId);

    return { statusCode: 204, body: "" };
};