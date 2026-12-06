/// <reference path="../.sst/platform/config.d.ts" />

const region = aws.getRegionOutput().name;

export const media = new sst.aws.Bucket("Media", {
  access: "public",
});

export const mediaBucketRegion = region;

export const mediaBaseUrl = $interpolate`https://${media.name}.s3.${region}.amazonaws.com`;

