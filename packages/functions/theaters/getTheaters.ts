import { getTheaters } from "@cine-reserve/core/theater";

export const handler = async () => {
    const theaters = await getTheaters();

    return {
        statusCode: 200,
        body: JSON.stringify(theaters),
    };
};