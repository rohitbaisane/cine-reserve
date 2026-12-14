"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { CreateTheaterState, DeleteTheaterState, FieldErrors } from "@/lib/theaters";

export async function createTheaterAction(
  _state: CreateTheaterState,
  formData: FormData,
): Promise<CreateTheaterState> {
  const base = process.env.API_URL?.replace(/\/$/, "");
  if (!base) {
    return { error: "API_URL is not set. Start the app with sst dev." };
  }

  const payload = {
    name: String(formData.get("name") ?? ""),
    city: String(formData.get("city") ?? ""),
    address: String(formData.get("address") ?? ""),
  };

  let response: Response;
  try {
    response = await fetch(`${base}/theaters`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch {
    return { error: "The theater service could not be reached." };
  }

  if (response.status === 400) {
    const body = (await response.json()) as { errors?: FieldErrors };
    return { fieldErrors: body.errors ?? {} };
  }

  if (!response.ok) {
    return { error: "The theater could not be created." };
  }

  revalidatePath("/theaters");
  redirect("/theaters?created=1");
}

export async function updateTheaterAction(
  _state: CreateTheaterState,
  formData: FormData,
): Promise<CreateTheaterState> {
  const base = process.env.API_URL?.replace(/\/$/, "");
  if (!base) {
    return { error: "API_URL is not set. Start the app with sst dev." };
  }

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) {
    return { error: "The theater could not be updated." };
  }

  const payload = {
    name: String(formData.get("name") ?? ""),
    city: String(formData.get("city") ?? ""),
    address: String(formData.get("address") ?? ""),
  };

  let response: Response;
  try {
    response = await fetch(`${base}/theaters/${id}`, {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch {
    return { error: "The theater service could not be reached." };
  }

  if (response.status === 400) {
    const body = (await response.json()) as { errors?: FieldErrors; error?: string };
    if (body.errors) return { fieldErrors: body.errors };
    return { error: body.error ?? "The theater could not be updated." };
  }

  if (response.status === 404) {
    return { error: "This theater no longer exists." };
  }

  if (!response.ok) {
    return { error: "The theater could not be updated." };
  }

  revalidatePath("/theaters");
  redirect("/theaters?updated=1");
}

export async function deleteTheaterAction(
  _state: DeleteTheaterState,
  formData: FormData,
): Promise<DeleteTheaterState> {
  const base = process.env.API_URL?.replace(/\/$/, "");
  if (!base) {
    return { error: "API_URL is not set. Start the app with sst dev." };
  }

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) {
    return { error: "The theater could not be deleted." };
  }

  let response: Response;
  try {
    response = await fetch(`${base}/theaters/${id}`, { method: "DELETE" });
  } catch {
    return { error: "The theater service could not be reached." };
  }

  if (!response.ok) {
    return { error: "The theater could not be deleted." };
  }

  revalidatePath("/theaters");
  redirect("/theaters?deleted=1");
}
