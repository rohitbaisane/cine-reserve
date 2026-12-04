import { getMovies } from "@cine-reserve/core/movie";

export const handler = async (event: { body: any; }) => {
    const movies = await getMovies();
    return {
        statusCode: 200,
        body: JSON.stringify(movies),
    };
};
