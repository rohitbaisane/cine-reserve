export type Show = {
  id: number;
  movieId: string;
  screenId: number;
  startTime: string;
  endTime: string;
  language: string;
  format: string;
};

export type FieldErrors = Record<string, string[] | undefined>;

export type CreateShowState = {
  error?: string;
  fieldErrors?: FieldErrors;
};

function apiUrl(path: string) {
  const base = process.env.API_URL?.replace(/\/$/, "");
  if (!base) return null;
  return `${base}${path}`;
}

export async function listShows(): Promise<
  { ok: true; shows: Show[] } | { ok: false; message: string }
> {
  const url = apiUrl("/shows");
  if (!url) {
    return { ok: false, message: "API_URL is not set. Start the app with sst dev." };
  }

  try {
    const response = await fetch(url, { next: { revalidate: 30, tags: ["shows"] } });
    if (!response.ok) {
      return { ok: false, message: "The show list could not be loaded." };
    }
    const shows = (await response.json()) as Show[];
    if (!Array.isArray(shows)) {
      return { ok: false, message: "The show list could not be loaded." };
    }
    return { ok: true, shows };
  } catch {
    return { ok: false, message: "The show service could not be reached." };
  }
}
