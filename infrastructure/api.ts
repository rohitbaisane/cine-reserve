/// <reference path="../.sst/platform/config.d.ts" />

const databaseUrl = new sst.Secret("DatabaseUrl");


const api = new sst.aws.ApiGatewayV2("ApiGateway");

api.route("GET /hello-world", {
    handler: "packages/functions/hello-world.handler",
    link:[databaseUrl]
});


