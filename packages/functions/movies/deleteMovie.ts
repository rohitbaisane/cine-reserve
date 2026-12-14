import { deleteMovie } from "@cine-reserve/core/movie";

export const handler = async (event: { pathParameters?: { id?: string } | null }) => {
    const id = event.pathParameters?.id;
    if (!id) {
        return {
            statusCode: 400,
            body: JSON.stringify({ message: "Movie id is required" }),
        };
    }

    await deleteMovie(id);

    return { statusCode: 204, body: "" };
};
