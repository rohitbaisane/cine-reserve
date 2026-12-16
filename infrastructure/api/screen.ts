export const routeConfigScreens = [
    {
        method: 'GET',
        handler: 'packages/functions/screens/getScreensByTheaterId.handler',
        route: '/theaters/{theaterId}/screens',
    },
    {
        method: 'POST',
        handler: 'packages/functions/screens/createScreen.handler',
        route: '/theaters/{theaterId}/screens',
    },
    {
        method: 'DELETE',
        handler: 'packages/functions/screens/deleteScreen.handler',
        route: '/screens/{screenId}'
    }
];
