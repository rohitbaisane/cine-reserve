export type Movie = {
  id: string;
  title: string;
  description: string | null;
  poster_url: string | null;
  runtime_mins: number;
  languages: string[];
  release_date: string;
};

export type FieldErrors = Record<string, string[] | undefined>;

export type CreateMovieState = {
  error?: string;
  fieldErrors?: FieldErrors;
};

export function posterImageSrc(stored: string | null) {
  if (!stored) return null;
  if (/^https?:\/\//i.test(stored)) return stored;
  const base = process.env.MEDIA_BASE_URL?.replace(/\/$/, "");
  if (!base) return null;
  return `${base}/${stored}`;
}

function apiUrl(path: string) {
  const base = process.env.API_URL?.replace(/\/$/, "");
  if (!base) return null;
  return `${base}${path}`;
}

export async function listMovies(): Promise<
  { ok: true; movies: Movie[] } | { ok: false; message: string }
> {
  const url = apiUrl("/movies");
  if (!url) {
    return { ok: false, message: "API_URL is not set. Start the app with sst dev." };
  }

  try {
    const response = await fetch(url, { next: { revalidate: 30, tags: ["movies"] } });
    if (!response.ok) {
      return { ok: false, message: "The movie list could not be loaded." };
    }
    const movies = (await response.json()) as Movie[];
    return {
      ok: true,
      movies: movies.map((movie) => ({
        ...movie,
        poster_url: posterImageSrc(movie.poster_url),
      })),
    };
  } catch {
    return { ok: false, message: "The movie service could not be reached." };
  }
}
