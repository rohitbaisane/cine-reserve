export const routeConfigShows = [
    {
        method: 'GET',
        handler: 'packages/functions/shows/getShows.handler',
        route: '/shows',
    },
    {
        method: 'POST',
        handler: 'packages/functions/shows/createShow.handler',
        route: '/shows',
    },
    {
        method: 'DELETE',
        handler: 'packages/functions/shows/deleteShow.handler',
        route: '/shows/{showId}'
    }
];
