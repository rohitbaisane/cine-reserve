"use server";

import { redirect } from "next/navigation";
import type { CreateMovieState, FieldErrors } from "@/lib/movies";

export async function createMovieAction(
  _state: CreateMovieState,
  formData: FormData,
): Promise<CreateMovieState> {
  const base = process.env.API_URL?.replace(/\/$/, "");
  if (!base) {
    return { error: "API_URL is not set. Start the app with sst dev." };
  }

  const description = String(formData.get("description") ?? "").trim();
  const posterUrl = String(formData.get("poster_url") ?? "").trim();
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
    ...(posterUrl ? { poster_url: posterUrl } : {}),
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

  redirect("/movies?created=1");
}
