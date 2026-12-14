"use server";

import { S3Client } from "@aws-sdk/client-s3";
import { createPresignedPost } from "@aws-sdk/s3-presigned-post";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { POSTER_MAX_BYTES, posterExtension } from "@/lib/poster";
import type { CreateMovieState, FieldErrors } from "@/lib/movies";

export type PosterUploadResult =
  | { ok: true; url: string; fields: Record<string, string>; key: string }
  | { ok: false; error: string };

export async function createPosterUpload(input: {
  contentType: string;
  contentLength: number;
}): Promise<PosterUploadResult> {
  const extension = posterExtension(input.contentType);
  if (!extension) {
    return { ok: false, error: "Poster must be a JPEG, PNG, or WebP image." };
  }
  if (
    !Number.isSafeInteger(input.contentLength) ||
    input.contentLength <= 0 ||
    input.contentLength > POSTER_MAX_BYTES
  ) {
    return { ok: false, error: "Poster must be 5 MB or smaller." };
  }

  const bucket = process.env.MEDIA_BUCKET_NAME;
  const region = process.env.MEDIA_BUCKET_REGION;
  if (!bucket || !region) {
    return { ok: false, error: "Media bucket is not configured. Start the app with sst dev." };
  }

  const key = `posters/${crypto.randomUUID()}.${extension}`;

  try {
    const { url, fields } = await createPresignedPost(
      new S3Client({
        region,
        requestChecksumCalculation: "WHEN_REQUIRED",
        responseChecksumValidation: "WHEN_REQUIRED",
      }),
      {
        Bucket: bucket,
        Key: key,
        Expires: 120,
        Fields: { "Content-Type": input.contentType },
        Conditions: [
          ["content-length-range", 1, POSTER_MAX_BYTES],
          ["eq", "$Content-Type", input.contentType],
        ],
      },
    );
    return { ok: true, url, fields, key };
  } catch (error) {
    console.error("Poster upload URL failed", error);
    return { ok: false, error: "The poster upload could not be started." };
  }
}

export async function createMovieAction(
  _state: CreateMovieState,
  formData: FormData,
): Promise<CreateMovieState> {
  const base = process.env.API_URL?.replace(/\/$/, "");
  if (!base) {
    return { error: "API_URL is not set. Start the app with sst dev." };
  }

  const description = String(formData.get("description") ?? "").trim();
  const posterKey = String(formData.get("poster_key") ?? "").trim();
  const languages = String(formData.get("languages") ?? "")
    .split(",")
    .map((language) => language.trim())
    .filter(Boolean);

  const payload = {
    title: String(formData.get("title") ?? ""),
    release_date: String(formData.get("release_date") ?? ""),
    runtime_mins: Number(formData.get("runtime_mins")),
    languages,
    ...(description ? { description } : {}),
    ...(posterKey ? { poster_url: posterKey } : {}),
  };

  let response: Response;
  try {
    response = await fetch(`${base}/movies`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch {
    return { error: "The movie service could not be reached." };
  }

  if (response.status === 400) {
    const body = (await response.json()) as { errors?: FieldErrors };
    return { fieldErrors: body.errors ?? {} };
  }

  if (!response.ok) {
    return { error: "The movie could not be created." };
  }

  revalidatePath("/movies");
  redirect("/movies?created=1");
}

export type DeleteMovieState = {
  error?: string;
};

export async function deleteMovieAction(
  _state: DeleteMovieState,
  formData: FormData,
): Promise<DeleteMovieState> {
  const base = process.env.API_URL?.replace(/\/$/, "");
  if (!base) {
    return { error: "API_URL is not set. Start the app with sst dev." };
  }

  const id = String(formData.get("id") ?? "");
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)) {
    return { error: "The movie could not be deleted." };
  }

  let response: Response;
  try {
    response = await fetch(`${base}/movies/${id}`, { method: "DELETE" });
  } catch {
    return { error: "The movie service could not be reached." };
  }

  if (!response.ok) {
    return { error: "The movie could not be deleted." };
  }

  revalidatePath("/movies");
  redirect("/movies?deleted=1");
}
