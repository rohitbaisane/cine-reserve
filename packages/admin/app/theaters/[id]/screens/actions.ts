"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { SCREEN_CAPACITY } from "@/lib/seat-layout";
import type { CreateScreenState, FieldErrors } from "@/lib/screens";

function screensPath(theaterId: number) {
  return `/theaters/${theaterId}/screens`;
}

export async function createScreenAction(
  _state: CreateScreenState,
  formData: FormData,
): Promise<CreateScreenState> {
  const base = process.env.API_URL?.replace(/\/$/, "");
  if (!base) {
    return { error: "API_URL is not set. Start the app with sst dev." };
  }

  const theaterId = Number(formData.get("theaterId"));
  if (!Number.isInteger(theaterId) || theaterId <= 0) {
    return { error: "This theater could not be found." };
  }

  const name = String(formData.get("name") ?? "").trim();
  const capacity = Number(formData.get("capacity"));
  const fieldErrors: FieldErrors = {};

  if (!name) fieldErrors.name = ["Enter a screen name."];
  if (capacity !== SCREEN_CAPACITY) {
    fieldErrors.capacity = [`This layout has ${SCREEN_CAPACITY} seats.`];
  }
  if (Object.keys(fieldErrors).length > 0) return { fieldErrors };

  let response: Response;
  try {
    response = await fetch(`${base}/theaters/${theaterId}/screens`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name, capacity, theaterId }),
    });
  } catch {
    return { error: "The screen service could not be reached." };
  }

  if (response.status === 400) {
    const body = (await response.json()) as { errors?: FieldErrors; error?: string };
    if (body.errors) return { fieldErrors: body.errors };
    return { error: body.error ?? "The screen could not be created." };
  }

  if (!response.ok) {
    return { error: "The screen could not be created." };
  }

  revalidatePath(screensPath(theaterId));
  redirect(`${screensPath(theaterId)}?created=1`);
}

export type DeleteScreenState = {
  error?: string;
};

export async function deleteScreenAction(
  _state: DeleteScreenState,
  formData: FormData,
): Promise<DeleteScreenState> {
  const base = process.env.API_URL?.replace(/\/$/, "");
  if (!base) {
    return { error: "API_URL is not set. Start the app with sst dev." };
  }

  const theaterId = Number(formData.get("theaterId"));
  const id = Number(formData.get("id"));
  if (!Number.isInteger(theaterId) || theaterId <= 0 || !Number.isInteger(id) || id <= 0) {
    return { error: "The screen could not be deleted." };
  }

  let response: Response;
  try {
    response = await fetch(`${base}/screens/${id}`, { method: "DELETE" });
  } catch {
    return { error: "The screen service could not be reached." };
  }

  if (!response.ok) {
    return { error: "The screen could not be deleted." };
  }

  revalidatePath(screensPath(theaterId));
  redirect(`${screensPath(theaterId)}?deleted=1`);
}
