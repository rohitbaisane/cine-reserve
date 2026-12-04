/// <reference path="../.sst/platform/config.d.ts" />

const databaseUrl = new sst.Secret("DatabaseUrl");

export const api = new sst.aws.ApiGatewayV2("ApiGateway");

api.route("POST /movies", {
    handler: "packages/functions/movies/createMovie.handler",
    link: [databaseUrl]
});

api.route("GET /movies", {
    handler: "packages/functions/movies/getMovies.handler",
    link: [databaseUrl]
});
