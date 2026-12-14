/// <reference path="../.sst/platform/config.d.ts" />

import { media } from "./storage";

import { routeConfig } from "./api/theater";

const databaseUrl = new sst.Secret("DatabaseUrl");

export const api = new sst.aws.ApiGatewayV2("ApiGateway");

routeConfig.forEach((route) => {
    api.route(`${route.method} ${route.route}`, {
        handler: route.handler,
        link: [databaseUrl, media]
    });
});

api.route("POST /movies", {
    handler: "packages/functions/movies/createMovie.handler",
    link: [databaseUrl, media]
});

api.route("GET /movies", {
    handler: "packages/functions/movies/getMovies.handler",
    link: [databaseUrl, media]
});

api.route("DELETE /movies/{id}", {
    handler: "packages/functions/movies/deleteMovie.handler",
    link: [databaseUrl]
});