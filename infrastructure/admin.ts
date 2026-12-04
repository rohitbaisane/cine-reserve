/// <reference path="../.sst/platform/config.d.ts" />

import { api } from "./api";

export const admin = new sst.aws.Nextjs("Admin", {
  path: "packages/admin",
  environment: {
    API_URL: api.url,
  },
});
