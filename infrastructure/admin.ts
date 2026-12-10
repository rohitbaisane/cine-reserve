/// <reference path="../.sst/platform/config.d.ts" />

import { api } from "./api";
import { media, mediaBaseUrl, mediaBucketRegion } from "./storage";

export const admin = new sst.aws.Nextjs("Admin", {
  path: "packages/admin",
  // SST 4.17.2 defaults to OpenNext 3.9.14, which cannot build Next.js 16.5.
  openNextVersion: "4.2.2",
  link: [media],
  environment: {
    API_URL: api.url,
    MEDIA_BUCKET_NAME: media.name,
    MEDIA_BUCKET_REGION: mediaBucketRegion,
    MEDIA_BASE_URL: mediaBaseUrl,
  },
});
