export const routeConfig = [
    {
        method: 'GET',
        handler: 'packages/functions/theaters/getTheaters.handler',
        route: '/theaters',
    },
    {
        method: 'POST',
        handler: 'packages/functions/theaters/createTheater.handler',
        route: '/theaters',
    },
    {
        method: 'PUT',
        handler: 'packages/functions/theaters/updateTheater.handler',
        route: '/theaters/{id}',
    },
    {
        method: 'DELETE',
        handler: 'packages/functions/theaters/updateTheater.handler',
        route: '/theaters/{id}',
    }
];
