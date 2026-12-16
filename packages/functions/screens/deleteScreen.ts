import { deleteScreen } from "@cine-reserve/core/screen";

export const handler = async (event: { pathParameters?: { screenId?: string } | null }) => {
    const screenId = Number(event.pathParameters?.screenId);
    if (!Number.isInteger(screenId) || screenId <= 0) {
        return {
            statusCode: 400,
            body: JSON.stringify({ message: "Screen id is required" }),
        };
    }

    await deleteScreen(screenId);

    return { statusCode: 204, body: "" };
};