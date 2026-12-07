import { getTheaters } from "@cine-reserve/core/theater";

export const hanlder = async (event: { body: any; }) => {
    const theaters = await getTheaters();

    return {
        statusCode: 200,
        body: JSON.stringify(theaters),
    };
};