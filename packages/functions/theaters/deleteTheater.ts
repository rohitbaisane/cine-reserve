import { deleteTheater } from "@cine-reserve/core/theater";

export const handler = async (event: { body: any; pathParameters: any; }) => {
    const { id } = event.pathParameters;

    await deleteTheater(Number(id));

    return {
        statusCode: 204,
        body: JSON.stringify({ message: "Theater deleted successfully" }),
    };
};