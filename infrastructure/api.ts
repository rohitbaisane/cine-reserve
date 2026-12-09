/// <reference path="../.sst/platform/config.d.ts" />

import { media } from "./storage";

const databaseUrl = new sst.Secret("DatabaseUrl");

export const api = new sst.aws.ApiGatewayV2("ApiGateway");

api.route("POST /movies", {
    handler: "packages/functions/movies/createMovie.handler",
    link: [databaseUrl, media]
});

api.route("GET /movies", {
    handler: "packages/functions/movies/getMovies.handler",
    link: [databaseUrl, media]
});

api.route("POST /theaters", {
    handler: "packages/functions/theaters/createTheater.handler",
    link: [databaseUrl]
});

api.route("PUT /theaters/{id}", {
    handler: "packages/functions/theaters/updateTheater.handler",
    link: [databaseUrl]
});

api.route("GET /theaters", {
    handler: "packages/functions/theaters/getTheaters.handler",
    link: [databaseUrl]
});

api.route("DELETE /theaters/{id}", {
    handler: "packages/functions/theaters/deleteTheater.handler",
    link: [databaseUrl]
});