/// <reference path="../.sst/platform/config.d.ts" />

const api = new sst.aws.ApiGatewayV2("ApiGateway");

api.route("GET /hello-world", {
    handler: "packages/functions/hello-world.handler",
});


