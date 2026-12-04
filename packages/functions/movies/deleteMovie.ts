import { deleteMovie } from "@cine-reserve/core/movie";

export const handler = async (event: { body: any; pathParameters: { id: string; }; }) => {
    const params = event.pathParameters;

    await deleteMovie(params.id);
};
