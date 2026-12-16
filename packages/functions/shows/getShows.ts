import { z } from "zod";
import { getShows } from "@cine-reserve/core/show";

export const handler = async (event: any) => {
    const shows = await getShows();

    return {
        statusCode: 201,
        body: JSON.stringify(shows),
    };
};