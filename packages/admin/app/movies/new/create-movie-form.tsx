"use client";

import Link from "next/link";
import { useActionState } from "react";
import { createMovieAction } from "../actions";
import type { CreateMovieState } from "@/lib/movies";

const initialState: CreateMovieState = {};

function FieldError({ messages }: { messages?: string[] }) {
  if (!messages?.length) return null;
  return <p className="field-error">{messages[0]}</p>;
}

export function CreateMovieForm() {
  const [state, action, pending] = useActionState(createMovieAction, initialState);
  const errors = state.fieldErrors;

  return (
    <form className="form-card" action={action}>
      <h1>Add a movie</h1>
      <p className="lede">This title is stored through the movies API.</p>
      {state.error ? <p className="form-error">{state.error}</p> : null}

      <label className="field">
        <span>Title</span>
        <input name="title" required />
        <FieldError messages={errors?.title} />
      </label>

      <label className="field">
        <span>Description</span>
        <textarea name="description" rows={3} maxLength={200} />
        <FieldError messages={errors?.description} />
      </label>

      <div className="grid">
        <label className="field">
          <span>Release date</span>
          <input name="release_date" type="date" required />
          <FieldError messages={errors?.release_date} />
        </label>
        <label className="field">
          <span>Runtime (minutes)</span>
          <input name="runtime_mins" type="number" min={1} step={1} required />
          <FieldError messages={errors?.runtime_mins} />
        </label>
      </div>

      <label className="field">
        <span>Languages</span>
        <input name="languages" placeholder="English, Hindi" required />
        <p className="hint">Separate languages with commas.</p>
        <FieldError messages={errors?.languages} />
      </label>

      <label className="field">
        <span>Poster URL</span>
        <input name="poster_url" type="url" placeholder="https://example.com/poster.jpg" />
        <FieldError messages={errors?.poster_url} />
      </label>

      <div className="actions">
        <Link className="button secondary" href="/movies">
          Cancel
        </Link>
        <button className="button" type="submit" disabled={pending}>
          {pending ? "Saving…" : "Save movie"}
        </button>
      </div>
    </form>
  );
}
