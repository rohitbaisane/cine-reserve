"use server";

import { listScreens, type Screen } from "@/lib/screens";

export async function loadScreensForTheater(
  theaterId: number,
): Promise<{ ok: true; screens: Screen[] } | { ok: false; message: string }> {
  if (!Number.isInteger(theaterId) || theaterId <= 0) {
    return { ok: false, message: "This theater could not be found." };
  }
  return listScreens(theaterId);
}
