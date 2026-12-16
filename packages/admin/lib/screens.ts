export type Screen = {
  id: number;
  name: string;
  capacity: number;
  theaterId: number;
  createdAt: string | null;
  updatedAt: string | null;
};

export type FieldErrors = Record<string, string[] | undefined>;

export type CreateScreenState = {
  error?: string;
  fieldErrors?: FieldErrors;
};

function apiUrl(path: string) {
  const base = process.env.API_URL?.replace(/\/$/, "");
  if (!base) return null;
  return `${base}${path}`;
}

export async function listScreens(
  theaterId: number,
): Promise<{ ok: true; screens: Screen[] } | { ok: false; message: string }> {
  const url = apiUrl(`/theaters/${theaterId}/screens`);
  if (!url) {
    return { ok: false, message: "API_URL is not set. Start the app with sst dev." };
  }

  try {
    const response = await fetch(url, { next: { revalidate: 30, tags: ["screens"] } });
    if (!response.ok) {
      return { ok: false, message: "The screen list could not be loaded." };
    }
    const screens = (await response.json()) as Screen[];
    if (!Array.isArray(screens)) {
      return { ok: false, message: "The screen list could not be loaded." };
    }
    return { ok: true, screens };
  } catch {
    return { ok: false, message: "The screen service could not be reached." };
  }
}
