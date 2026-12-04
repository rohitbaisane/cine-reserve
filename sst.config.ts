/// <reference path="./.sst/platform/config.d.ts" />

export default $config({
  app(input) {
    return {
      name: "cine-reserve",
      removal: input?.stage === "production" ? "retain" : "remove",
      protect: ["production"].includes(input?.stage),
      home: "aws",
      region: "ap-south-1"
    };
  },
  async run() {
    require("./infrastructure/api");
    require("./infrastructure/admin");
  },
});
