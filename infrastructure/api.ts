/// <reference path="../.sst/platform/config.d.ts" />

import { media } from "./storage";

import { routeConfig } from "./api/theater";
import { routeConfigScreens } from './api/screen';


const routes = routeConfig.concat(routeConfigScreens);

const databaseUrl = new sst.Secret("DatabaseUrl");

export const api = new sst.aws.ApiGatewayV2("ApiGateway");

routes.forEach((route) => {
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

api.route("GET /shows", {
    handler: "packages/functions/shows/getShows.handler",
    link: [databaseUrl]
});

api.route("POST /shows", {
    handler: "packages/functions/shows/createShow.handler",
    link: [databaseUrl]
});

api.route("DELETE /shows/{showId}", {
    handler: "packages/functions/shows/deleteShow.handler",
    link: [databaseUrl]
});