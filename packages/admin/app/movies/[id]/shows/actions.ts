"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { CreateShowState, FieldErrors } from "@/lib/shows";

const movieIdPattern =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function showsPath(movieId: string) {
  return `/movies/${movieId}/shows`;
}

function showInstant(date: string, clock: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^\d{2}:\d{2}$/.test(clock)) return null;
  const value = new Date(`${date}T${clock}:00`);
  if (Number.isNaN(value.getTime())) return null;
  return value.toISOString();
}

export async function createShowAction(
  _state: CreateShowState,
  formData: FormData,
): Promise<CreateShowState> {
  const base = process.env.API_URL?.replace(/\/$/, "");
  if (!base) {
    return { error: "API_URL is not set. Start the app with sst dev." };
  }

  const movieId = String(formData.get("movieId") ?? "");
  if (!movieIdPattern.test(movieId)) {
    return { error: "This movie could not be found." };
  }

  const theaterId = Number(formData.get("theaterId"));
  const screenId = Number(formData.get("screenId"));
  const showDate = String(formData.get("showDate") ?? "");
  const startClock = String(formData.get("startClock") ?? "");
  const endClock = String(formData.get("endClock") ?? "");
  const startTime = showInstant(showDate, startClock);
  const endTime = showInstant(showDate, endClock);
  const language = String(formData.get("language") ?? "").trim();
  const format = String(formData.get("format") ?? "");
  const fieldErrors: FieldErrors = {};

  if (!Number.isInteger(theaterId) || theaterId <= 0) {
    fieldErrors.theaterId = ["Choose a theater."];
  }
  if (!Number.isInteger(screenId) || screenId <= 0) {
    fieldErrors.screenId = ["Enter the screen id."];
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(showDate)) {
    fieldErrors.showDate = ["Choose a date."];
  } else if (!startTime) {
    fieldErrors.startClock = ["Choose a start time."];
  } else if (!endTime) {
    fieldErrors.endClock = ["Choose an end time."];
  } else if (new Date(endTime) <= new Date(startTime)) {
    fieldErrors.endClock = ["End time must be after the start time."];
  }
  if (!language) fieldErrors.language = ["Enter a language."];
  if (!format) fieldErrors.format = ["Choose a format."];
  if (Object.keys(fieldErrors).length > 0) return { fieldErrors };

  let response: Response;
  try {
    response = await fetch(`${base}/shows`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        movieId,
        theaterId,
        screenId,
        startTime,
        endTime,
        language,
        format,
      }),
    });
  } catch {
    return { error: "The show service could not be reached." };
  }

  if (response.status === 400) {
    const body = (await response.json()) as { errors?: FieldErrors };
    return { fieldErrors: body.errors ?? {} };
  }

  if (!response.ok) {
    return { error: "The show could not be created." };
  }

  revalidatePath(showsPath(movieId));
  redirect(`${showsPath(movieId)}?created=1`);
}

export type DeleteShowState = {
  error?: string;
};

export async function deleteShowAction(
  _state: DeleteShowState,
  formData: FormData,
): Promise<DeleteShowState> {
  const base = process.env.API_URL?.replace(/\/$/, "");
  if (!base) {
    return { error: "API_URL is not set. Start the app with sst dev." };
  }

  const movieId = String(formData.get("movieId") ?? "");
  const id = Number(formData.get("id"));
  if (!movieIdPattern.test(movieId) || !Number.isInteger(id) || id <= 0) {
    return { error: "The show could not be deleted." };
  }

  let response: Response;
  try {
    response = await fetch(`${base}/shows/${id}`, { method: "DELETE" });
  } catch {
    return { error: "The show service could not be reached." };
  }

  if (!response.ok) {
    return { error: "The show could not be deleted." };
  }

  revalidatePath(showsPath(movieId));
  redirect(`${showsPath(movieId)}?deleted=1`);
}
