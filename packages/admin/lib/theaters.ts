export type Theater = {
  id: number;
  name: string;
  city: string;
  address: string;
  createdAt: string | null;
  updatedAt: string | null;
};

export type FieldErrors = Record<string, string[] | undefined>;

export type CreateTheaterState = {
  error?: string;
  fieldErrors?: FieldErrors;
};

export type DeleteTheaterState = {
  error?: string;
};

function apiUrl(path: string) {
  const base = process.env.API_URL?.replace(/\/$/, "");
  if (!base) return null;
  return `${base}${path}`;
}

export async function listTheaters(): Promise<
  { ok: true; theaters: Theater[] } | { ok: false; message: string }
> {
  const url = apiUrl("/theaters");
  if (!url) {
    return { ok: false, message: "API_URL is not set. Start the app with sst dev." };
  }

  try {
    const response = await fetch(url, { next: { revalidate: 30, tags: ["theaters"] } });
    if (!response.ok) {
      return { ok: false, message: "The theater list could not be loaded." };
    }
    const theaters = (await response.json()) as Theater[];
    return { ok: true, theaters };
  } catch {
    return { ok: false, message: "The theater service could not be reached." };
  }
}
